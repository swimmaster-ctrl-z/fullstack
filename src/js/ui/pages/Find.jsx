import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { api } from "../../repository/network/api/client";

export default function Find(){
  const [q, setQ] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const handle = setTimeout(() => {
      setLoading(true);
      api
        .get("/users/", {
          params: q ? { search: q } : undefined,
          auth: false,
        })
        .then((data) => {
          if (!active) return;
          setUsers(Array.isArray(data) ? data : []);
          setError("");
        })
        .catch((err) => {
          if (!active) return;
          setError(err?.message || "Не удалось загрузить пользователей");
        })
        .finally(() => active && setLoading(false));
    }, 250);

    return () => {
      active = false;
      clearTimeout(handle);
    };
  }, [q]);

  const results = useMemo(() => users ?? [], [users]);

  return (
    <main>
      <div className="container">
        <h1 className="page-title">Search user</h1>

        <div className="narrow">
          <div className="searchbar">
            <input
              className="input"
              placeholder="Print nickname"
              value={q}
              onChange={(e)=>setQ(e.target.value)}
            />
          </div>

          {error ? <div style={{ color: "#b00020" }}>{error}</div> : null}

          <div className="card-list">
            {loading && <div>Loading...</div>}
            {!loading && results.length === 0 && <div>No users</div>}
            {results.map(u => {
              const displayName = u.nickname || u.username;
              const initials = displayName?.[0] || "?";
              const name = [u.first_name, u.last_name].filter(Boolean).join(" ").trim();
              return (
                <Link key={u.id} to={`/users/${u.id}`} className="card user-card" style={{ textDecoration:"none", color:"inherit", display:"flex", alignItems:"center", gap:12 }}>
                  <span className="avatar user-avatar" style={{ background: "#6C55E7" }}>
                    {initials}
                  </span>
                  <div className="user-title">
                    {displayName}{name ? ` (${name})` : ""}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </main>
  );
}
