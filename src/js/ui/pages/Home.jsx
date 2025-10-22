import React, { useEffect, useMemo, useState } from "react";
import { listItems, joinItem } from "../../repository/network/service/challengesService";

function Card({ it, onJoin }){
  return (
    <article className="card card-feed">
      <div className="card_left">
        <a className="author" href="#">{it.author}</a>

        <div className="card_head">
          <h3 className="title">{it.title}</h3>
          <span className="pill pill-green pill-week">{it.weeks} week</span>
        </div>

        <p className="desc">{it.desc}</p>
      </div>

      <div className="card_right">
        {it.joined
          ? <button className="btn btn-success btn-pill btn-join" disabled>Joined</button>
          : <button className="btn btn-danger  btn-pill btn-join" onClick={onJoin}>Join</button>
        }
        <button className="btn btn-success btn-pill btn-comments">View comments</button>
      </div>
    </article>
  );
}

export default function Home() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("new");

  useEffect(() => {
    listItems().then(setItems).catch(console.error);
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    const byQ = !s
      ? items
      : items.filter(it =>
          (it.title + " " + it.desc + " " + it.author).toLowerCase().includes(s)
        );
    return [...byQ].sort((a, b) => {
      if (sort === "duration") return (a.weeks || 0) - (b.weeks || 0);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [items, q, sort]);

  async function handleJoin(id) {
    await joinItem(id);
    setItems(prev => prev.map(x => x.id === id ? { ...x, joined: true } : x));
  }

  return (
    <main>
      <div className="container">
        <h1 className="page-title">Just challenge it</h1>

        <div className="toolbar">
          <input
            className="input"
            placeholder="Search challenge..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="sort">
            <label style={{display:"none"}} htmlFor="sort">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="new">Newest</option>
              <option value="duration">Duration</option>
            </select>
          </div>
        </div>

        <div className="feed">
          {filtered.map(it => (
            <Card key={it.id} it={it} onJoin={() => handleJoin(it.id)} />
          ))}
        </div>
      </div>
    </main>
  );
}