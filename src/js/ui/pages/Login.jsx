import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [nick, setNick] = useState("");
  const [pass, setPass] = useState("");

  const submit = (e) => {
    e.preventDefault();
    nav("/");
  };

  return (
    <div className="auth_box">
      <h1 className="auth_title">JUST CHALLENGE IT</h1>
      <form className="form-stack" onSubmit={submit}>
        <input
          className="field field-xl"
          placeholder="Nickname"
          value={nick}
          onChange={(e) => setNick(e.target.value)}
        />
        <input
          className="field field-xl"
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <button className="btn btn-success btn-xl" type="submit">
          Sign in /<br/>Sign up
        </button>
      </form>
    </div>
  );
}