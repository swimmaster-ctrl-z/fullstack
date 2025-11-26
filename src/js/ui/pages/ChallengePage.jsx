import React, { useState } from "react";
import { useLocation, useParams } from "react-router-dom";

export default function ChallengePage(){
  const { state } = useLocation();
  const { id } = useParams();
  const item = state?.item ?? {
    id, author:"Jenna Ortega", title:"Run 20km in 1 week",
    desc:"It’s easier than look:)", weeks:1, joined:true
  };

  const [comments, setComments] = useState([
    { id:1, user:"Ryan Gosling", text:"Look’s easy", color:"#E84B3C" }
  ]);
  const [text, setText] = useState("");

  const send = (e) => {
    e.preventDefault();
    const t = text.trim(); if (!t) return;
    setComments(prev => [...prev, { id:Date.now(), user:"You", text:t, color:"#444" }]);
    setText("");
  };

  return (
    <main>
      <div className="container">
        <h1 className="page-title" style={{marginBottom:12}}>Challenge</h1>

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
            <button className="btn btn-success btn-pill btn-join" disabled>Joined</button>
            <button className="btn btn-success btn-pill btn-comments">View comments</button>
          </div>
        </article>

        <h2 style={{margin:"18px 0"}}>Comments</h2>
        <div className="comments">
          {comments.map(c => (
            <div key={c.id} className="comment">
              <span className="avatar" style={{background:c.color}}>{c.user[0]}</span>
              <div className="comment_name">{c.user}</div>
              <div>{c.text}</div>
            </div>
          ))}
        </div>

        <form className="comment-form" onSubmit={send}>
          <input className="field" placeholder="Write a comment"
                 value={text} onChange={(e)=>setText(e.target.value)} />
          <button className="btn btn-success">Send</button>
        </form>
      </div>
    </main>
  );
}