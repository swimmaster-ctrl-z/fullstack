import React from "react";
import { Link } from "react-router-dom";

function WeekPill({ weeks }) {
  const w = Number(String(weeks).match(/\d+/)?.[0] ?? weeks);
  const cls =
    w <= 1 ? "pill pill-week pill-danger" : "pill pill-week pill-green";
  return <span className={cls}>{weeks} week</span>;
}

function CLCard({ item }) {
  return (
    <div className="card cl-card">
      <div className="cl-head">
        <h3 className="cl-title">{item.title}</h3>
        <WeekPill weeks={item.weeks} />
      </div>

      <p className="cl-desc">{item.desc}</p>

      <div className="progress">
        <div className="progress_fill" style={{ width: `${item.progress}%` }}>
          <span>{item.progress}%</span>
        </div>
      </div>

      <Link
        className="btn btn-success btn-comments btn-pill"
        to={'/challenge'}
      >
        View comments
      </Link>
    </div>
  );
}

const ACTIVE = [
  { id: 101, title: "Read 2 books per month", weeks: 4, desc: "It’s harder than look…", progress: 70 },
  { id: 102, title: "Get a GF", weeks: 1, desc: "No Winter Arc", progress: 70 },
];

const DONE = [
  { id: 201, title: "Run a marathon", weeks: 15, desc: "It’s harder than look…", progress: 100 },
];

export default function ChallengesList() {
  return (
    <main>
      <div className="container">
        <h1 className="page-title">Challenge’s List</h1>

        <div className="grid-two">
          <section>
            <h2 style={{ margin: "12px 0 14px" }}>Active</h2>
            <div className="cl-col" style={{ display: "grid", gap: "32px" }}>
              {ACTIVE.map((it) => (
                <CLCard key={it.id} item={it} />
              ))}
            </div>
          </section>

          <section>
            <h2 style={{ margin: "12px 0 14px" }}>Completed</h2>
            <div className="cl-col" style={{ display: "grid", gap: "32px" }}>
              {DONE.map((it) => (
                <CLCard key={it.id} item={it} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}