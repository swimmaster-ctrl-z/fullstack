import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { listItems, joinItem } from "../../repository/network/service/challengesService";

function Card({ item, onJoin }){
  return (
    <article className="card card-feed">
      <div className="card_left">
        <a className="author" href="#">{item.author}</a>

        <div className="card_head">
          <h3 className="title">{item.title}</h3>
          <span className="pill pill-green pill-week">{item.weeks} week</span>
        </div>

        <p className="desc">{item.desc}</p>
      </div>

      <div className="card_right">
        {item.joined
          ? <button className="btn btn-success btn-pill btn-join" disabled>Joined</button>
          : <button className="btn btn-danger  btn-pill btn-join" onClick={onJoin}>Join</button>
        }
        <Link
          className="btn btn-success btn-comments btn-pill"
          to={`/challenge/${item.id}`}
          state={{ item }}
        >
          View comments
        </Link>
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
      : items.filter(item =>
          (item.title + " " + item.desc + " " + item.author).toLowerCase().includes(s)
        );
    return [...byQ].sort((a, b) => {
      if (sort === "duration") return (a.weeks || 0) - (b.weeks || 0);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [items, q, sort]);

  async function handleJoin(id) {
    try {
      await joinItem(id);
      setItems(prev => prev.map(x => x.id === id ? { ...x, joined: true } : x));
    } catch (err) {
      console.error(err);
    }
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
          {filtered.map(item => (
            <Card key={item.id} item={{ ...item, progress: item.progress ?? 0 }} onJoin={() => handleJoin(item.id)} />
          ))}
        </div>
      </div>
    </main>
  );
}
