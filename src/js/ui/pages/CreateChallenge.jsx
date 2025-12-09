import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../../repository/network/api/client";

export default function CreateChallenge(){
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [weeks, setWeeks] = useState("");
  const [desc, setDesc] = useState("");
  const [priv, setPriv] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!title || !weeks) {
      setError("Заполните название и период");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        title,
        desc,
        duration: Number(weeks),
        is_private: priv,
      };
      const created = await api.post("/challenges/", payload);
      nav(`/challenge/${created.id}`, { replace: true });
    } catch (err) {
      setError(err?.message || "Не удалось создать челлендж");
    } finally {
      setLoading(false);
    }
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
          {error ? <div style={{ color: "#b00020" }}>{error}</div> : null}
          <button className="btn btn-success btn-xl" type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </button>
        </form>
      </div>
    </main>
  );
}
