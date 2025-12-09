import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

import { api } from "../../repository/network/api/client";

export default function ChallengePage(){
  const { state } = useLocation();
  const { id } = useParams();
  const [item, setItem] = useState(state?.item || null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      api.get(`/challenges/${id}/`, { auth: false }),
      api.get("/comments/", { params: { challenge: id }, auth: false }),
    ])
      .then(([challenge, comms]) => {
        setItem(challenge);
        setComments(Array.isArray(comms) ? comms : []);
        setError("");
      })
      .catch((err) => setError(err?.message || "Не удалось загрузить челлендж"))
      .finally(() => setLoading(false));
  }, [id]);

  const send = async (e) => {
    e.preventDefault();
    const t = text.trim(); if (!t || !id) return;
    setSending(true);
    try {
      const newComment = await api.post("/comments/", { text: t, challenge: id });
      setComments(prev => [newComment, ...prev]);
      setText("");
      setError("");
    } catch (err) {
      setError(err?.message || "Не удалось отправить комментарий");
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <main>
        <div className="container">Loading...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <div className="container">{error}</div>
      </main>
    );
  }

  if (!item) {
    return (
      <main>
        <div className="container">Challenge not found</div>
      </main>
    );
  }

  return (
    <main>
      <div className="container">
        <h1 className="page-title" style={{marginBottom:12}}>Challenge</h1>

        <article className="card card-feed">
          <div className="card_left">
            <a className="author" href="#">{item.owner?.username}</a>
            <div className="card_head">
              <h3 className="title">{item.title}</h3>
              <span className="pill pill-green pill-week">{item.duration} week</span>
            </div>
            <p className="desc">{item.desc}</p>
          </div>
          <div className="card_right">
            <button className="btn btn-success btn-pill btn-join" disabled>Joined</button>
            <button className="btn btn-success btn-pill btn-comments">View comments</button>
          </div>
        </article>

        <h2 style={{margin:"18px 0"}}>Comments</h2>
        <div className="comments">
          {comments.map(c => {
            const initials = c.user?.username?.[0] || "?";
            return (
              <div key={c.id} className="comment">
                <span className="avatar" style={{background:"#6C55E7"}}>{initials}</span>
                <div className="comment_name">{c.user?.username || "User"}</div>
                <div>{c.text}</div>
              </div>
            );
          })}
          {!comments.length && <div>No comments yet</div>}
        </div>

        <form className="comment-form" onSubmit={send}>
          <input className="field" placeholder="Write a comment"
                 value={text} onChange={(e)=>setText(e.target.value)} />
          <button className="btn btn-success" disabled={sending}>
            {sending ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </main>
  );
}
