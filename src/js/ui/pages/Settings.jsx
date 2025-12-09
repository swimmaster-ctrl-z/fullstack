import React, { useEffect, useState } from "react";

import { api } from "../../repository/network/api/client";
import { useAuth } from "../auth/AuthContext";

export default function Settings(){
  const { user } = useAuth();
  const [nickname, setNickname] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");
  const [bio, setBio] = useState("");
  const [profileId, setProfileId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.id) return;
    setLoading(true);
    api
      .get(`/users/${user.id}/`)
      .then((data) => {
        setNickname(data.nickname || data.username || "");
        setAge(data.age ?? "");
        setSex(data.sex || "");
        setBio(data.bio || "");
        setProfileId(data.profile_id);
        setMessage("");
        setError("");
      })
      .catch((err) => setError(err?.message || "Не удалось загрузить профиль"))
      .finally(() => setLoading(false));
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    if (!profileId) {
      setError("Не найден профиль пользователя");
      return;
    }
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await api.patch(`/profiles/${profileId}/`, {
        nickname,
        age: age === "" ? null : Number(age),
        sex: sex || null,
        bio: bio || "",
      });
      setMessage("Сохранено");
    } catch (err) {
      setError(err?.message || "Не удалось сохранить");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main>
      <div className="container">
        <h1 className="page-title">Settings</h1>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <form className="form-stack" onSubmit={submit}>
            <input
              className="field"
              placeholder="Change nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
            <input
              className="field"
              placeholder="Change age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              type="number"
              min="0"
            />
            <select
              className="field"
              value={sex}
              onChange={(e) => setSex(e.target.value)}
              style={{ width: "100%" }}
            >
              <option value="">Choose sex</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <textarea
              className="field field-area"
              placeholder="Bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
            {message ? <div style={{ color: "#2ECC71" }}>{message}</div> : null}
            {error ? <div style={{ color: "#b00020" }}>{error}</div> : null}
            <button className="btn btn-success btn-xl" type="submit" disabled={saving}>
              {saving ? "Saving..." : "Apply changes"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
