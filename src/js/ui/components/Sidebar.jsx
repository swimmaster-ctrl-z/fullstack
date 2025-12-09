import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";

const Item = ({ to, icon, label, end }) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) => "side_item" + (isActive ? " is-active" : "")}
  >
    <img className="icon-img" src={icon} alt="" aria-hidden="true" />
    <span className="side_label">{label}</span>
  </NavLink>
);

export default function Sidebar(){
  const nav = useNavigate();
  const { logout } = useAuth();

  const onLogout = () => {
    logout();
    nav("/login", { replace: true });
  };

  return (
    <aside className="side">
      <nav className="side_wrap">
        <div className="side_group">
          <NavLink to="/" end className={({isActive})=>"side_item"+(isActive?" is-active":"")}>
            <svg className="icon-svg" viewBox="0 0 24 24" aria-hidden><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
            <span className="side_label">Feed</span>
          </NavLink>
          <Item to="/profile"  icon={'res/drawable/user-solid-full.svg'}                 label="Profile" />
          <Item to="/find"     icon={'res/drawable/magnifying-glass-solid-full.svg'}     label="Find User" />
          <Item to="/settings" icon={'res/drawable/sliders-solid-full.svg'}              label="Settings" />
        </div>

        <button type="button" onClick={onLogout} className="side_item" style={{ background: "none", border: "none", width: "100%" }}>
          <img className="icon-img" src={'res/drawable/right-from-bracket-solid-full.svg'} alt="" aria-hidden="true" />
          <span className="side_label">Log Out</span>
        </button>
      </nav>
    </aside>
  );
}
