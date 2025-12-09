import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { api } from "../../repository/network/api/client";
import { useAuth } from "../auth/AuthContext";

function WeekPill({ weeks }) {
  const w = Number(String(weeks).match(/\d+/)?.[0] ?? weeks);
  const cls =
    w <= 1 ? "pill pill-week pill-danger" : "pill pill-week pill-green";
  return <span className={cls}>{weeks} week</span>;
}

function CLCard({ item }) {
  const progress = item.progress ?? 0;
  return (
    <div className="card cl-card">
      <div className="cl-head">
        <h3 className="cl-title">{item.challenge?.title}</h3>
        <WeekPill weeks={item.challenge?.duration} />
      </div>

      <p className="cl-desc">{item.challenge?.desc}</p>

      <div className="progress">
        <div className="progress_fill" style={{ width: `${progress}%` }}>
          <span>{progress}%</span>
        </div>
      </div>

      <Link
        className="btn btn-success btn-comments btn-pill"
        to={`/challenge/${item.challenge?.id}`}
      >
        View comments
      </Link>
    </div>
  );
}

export default function ChallengesList() {
  const { user } = useAuth();
  const params = useParams();
  const userId = params?.id || user?.id;
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    api
      .get(`/users/${userId}/challenges/`)
      .then((data) => {
        setItems(Array.isArray(data) ? data : []);
        setError("");
      })
      .catch((err) => setError(err?.message || "Не удалось загрузить челленджи"))
      .finally(() => setLoading(false));
  }, [userId]);

  const active = useMemo(
    () => items.filter((it) => (it.progress ?? 0) < 100),
    [items]
  );
  const done = useMemo(
    () => items.filter((it) => (it.progress ?? 0) >= 100),
    [items]
  );

  return (
    <main>
      <div className="container">
        <h1 className="page-title">Challenge’s List</h1>

        {error ? <div style={{ color: "#b00020" }}>{error}</div> : null}
        {loading ? <div>Loading...</div> : null}

        <div className="grid-two">
          <section>
            <h2 style={{ margin: "12px 0 14px" }}>Active</h2>
            <div className="cl-col" style={{ display: "grid", gap: "32px" }}>
              {active.map((it) => (
                <CLCard key={it.id} item={it} />
              )) || null}
              {!loading && !active.length ? <div>No active challenges</div> : null}
            </div>
          </section>

          <section>
            <h2 style={{ margin: "12px 0 14px" }}>Completed</h2>
            <div className="cl-col" style={{ display: "grid", gap: "32px" }}>
              {done.map((it) => (
                <CLCard key={it.id} item={it} />
              )) || null}
              {!loading && !done.length ? <div>No completed challenges</div> : null}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
