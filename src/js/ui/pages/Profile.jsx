import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { api } from "../../repository/network/api/client";
import { useAuth } from "../auth/AuthContext";

export default function Profile(){
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const userId = id || currentUser?.id;

  const [profile, setProfile] = useState(null);
  const [challenges, setChallenges] = useState([]);
  const [progressDrafts, setProgressDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(null);

  const isSelf = useMemo(
    () => currentUser && userId && Number(currentUser.id) === Number(userId),
    [currentUser, userId]
  );

  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    Promise.all([
      api.get(`/users/${userId}/`, { auth: false }),
      api.get(`/users/${userId}/challenges/`),
    ])
      .then(([userData, challengeData]) => {
        setProfile(userData);
        const list = Array.isArray(challengeData) ? challengeData : [];
        setChallenges(list);
        setProgressDrafts(
          list.reduce((acc, item) => ({ ...acc, [item.id]: item.progress }), {})
        );
        setError("");
      })
      .catch((err) => setError(err?.message || "Не удалось загрузить профиль"))
      .finally(() => setLoading(false));
  }, [userId]);

  const handleProgressChange = (id, value) => {
    const v = Math.max(0, Math.min(100, Number(value) || 0));
    setProgressDrafts((prev) => ({ ...prev, [id]: v }));
  };

  const saveProgress = async (item) => {
    setSaving(item.id);
    try {
      const payload = { progress: progressDrafts[item.id] };
      const updated = await api.patch(`/user-challenges/${item.id}/`, payload);
      setChallenges((prev) =>
        prev.map((ch) => (ch.id === item.id ? { ...ch, ...updated } : ch))
      );
      setProgressDrafts((prev) => ({ ...prev, [item.id]: updated.progress }));
    } catch (err) {
      setError(err?.message || "Не удалось сохранить прогресс");
    } finally {
      setSaving(null);
    }
  };

  const progressAvg = useMemo(() => {
    if (!challenges.length) return 0;
    const sum = challenges.reduce((acc, c) => acc + (c.progress || 0), 0);
    return Math.round(sum / challenges.length);
  }, [challenges]);

  if (loading) {
    return (
      <main className="scrollable">
        <div className="container profile-page">Загрузка...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="scrollable">
        <div className="container profile-page">{error}</div>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="scrollable">
        <div className="container profile-page">Профиль не найден</div>
      </main>
    );
  }

  const displayName = profile.nickname || profile.username;
  const initials = displayName?.[0] || "?";
  const fullName = [profile.first_name, profile.last_name]
    .filter(Boolean)
    .join(" ");

  return (
    <main className="scrollable">
      <div className="container profile-page">
        <div className="profile" style={{ marginBottom: 16 }}>
          <span className="avatar avatar-xl" style={{ background: profile.avatar_color || "#6C55E7" }}>
            {initials}
          </span>

          <div className="profile_info">
            <div><b>Nickname:</b> {displayName}</div>
            {fullName ? <div><b>Name:</b> {fullName}</div> : null}
            {profile.age ? <div><b>Age:</b> {profile.age}</div> : null}
            {profile.sex ? <div><b>Sex:</b> {profile.sex}</div> : null}
            {profile.bio ? <div><b>Bio:</b> {profile.bio}</div> : null}
          </div>
        </div>

        <h2 className="section-title">Completed</h2>
        <div className="progress">
          <div className="progress_fill" style={{ width: `${progressAvg}%` }}>
            <span>{progressAvg}%</span>
          </div>
        </div>

        <h2 className="section-title" style={{ marginTop: 24 }}>Challenges</h2>
        <div className="cl-col">
          {challenges.map((item) => (
            <div key={item.id} className="card cl-card">
            <div className="cl-head">
                <h3 className="cl-title">{item.challenge?.title}</h3>
                <span className="pill pill-week pill-green">
                  {item.challenge?.duration} week
                </span>
              </div>
              <p className="cl-desc">{item.challenge?.desc || "No description"}</p>

              <div className="progress progress-small">
                <div className="progress_fill" style={{ width: `${item.progress ?? 0}%` }}>
                  <span>{item.progress ?? 0}%</span>
                </div>
              </div>

              {isSelf ? (
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className="field"
                    style={{ maxWidth: 160 }}
                    value={progressDrafts[item.id] ?? item.progress}
                    onChange={(e) => handleProgressChange(item.id, e.target.value)}
                  />
                  <button
                    className="btn btn-success btn-pill"
                    style={{ minHeight: 44, padding: "12px 24px" }}
                    onClick={() => saveProgress(item)}
                    disabled={saving === item.id}
                  >
                    {saving === item.id ? "Saving..." : "Save"}
                  </button>
                </div>
              ) : null}
            </div>
          ))}
          {!challenges.length && <div>Пока нет челленджей</div>}
        </div>

        <div className="profile-actions">
          {isSelf ? (
            <>
              <Link to="/challenge-list" className="btn btn-primary btn-md btn-pill btn-wide-narrow">
                Challenge’s List
              </Link>
              <Link to="/create-challenge" className="btn btn-primary btn-md btn-pill btn-wide-narrow">
                Create challenge
              </Link>
            </>
          ) : (
            <Link
              to={`/users/${userId}/challenge-list`}
              className="btn btn-primary btn-md btn-pill btn-wide-narrow"
            >
              Challenges of user
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
