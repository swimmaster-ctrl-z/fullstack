import React, { useMemo, useState } from "react";


const USERS = [
  { id: 1, nick: "Ryan Gosling",  age: 25, color: "#E84B3C" },
  { id: 2, nick: "Jenna Ortega",  age: 21, color: "#4B5BEF" },
  { id: 3, nick: "Makar Rasanov", age: 20, color: "#F39C12" },
  { id: 4, nick: "Amina Khisamova", age: 28, color: "#2ECC71" },
];

export default function Find(){
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return USERS;
    return USERS.filter(u => u.nick.toLowerCase().includes(s));
  }, [q]);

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

          <div className="card-list">
            {results.map(u => (
              <div key={u.id} className="card" style={{ display:"flex", alignItems:"center", gap:12 }}>
                <span className="avatar" style={{ background:u.color, width:46, height:46 }}>{u.nick[0]}</span>
                <div className="title" style={{ fontSize:18, margin:0 }}>
                  {u.nick}, {u.age}y
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}