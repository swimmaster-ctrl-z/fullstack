import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateChallenge(){
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [weeks, setWeeks] = useState("");
  const [desc, setDesc] = useState("");
  const [priv, setPriv] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    nav("/");
  };

  return (
    <main>
      <div className="container">
        <h1 className="page-title">Create Challenge</h1>
        <form className="form-stack" onSubmit={submit}>
          <input className="field" placeholder="Write a title"
                 value={title} onChange={(e)=>setTitle(e.target.value)} />
          <input className="field" placeholder="Choose a period in weeks"
                 value={weeks} onChange={(e)=>setWeeks(e.target.value)} />
          <textarea className="field field-area" placeholder="Description"
                    value={desc} onChange={(e)=>setDesc(e.target.value)} />
          <label className="check">
            <input type="checkbox" checked={priv} onChange={(e)=>setPriv(e.target.checked)} />
            <span>Make a private</span>
          </label>
          <button className="btn btn-success btn-xl" type="submit">Create</button>
        </form>
      </div>
    </main>
  );
}