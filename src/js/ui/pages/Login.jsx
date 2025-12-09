import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";
import { api } from "../../repository/network/api/client";

export default function Login() {
  const nav = useNavigate();
  const { state } = useLocation();
  const { login } = useAuth();
  const [nick, setNick] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!nick || !pass) {
      setError("Введите логин и пароль");
      return;
    }
    setLoading(true);
    try {
      await login(nick, pass);
      const to = state?.from?.pathname || "/";
      nav(to, { replace: true });
    } catch (err) {
      const msg = err?.message || "";
      if (msg.includes("No active account")) {
        try {
          await api.post(
            "/users/",
            { username: nick, password: pass },
            { auth: false }
          );
          await login(nick, pass);
          const to = state?.from?.pathname || "/";
          nav(to, { replace: true });
          return;
        } catch (signErr) {
          setError(signErr?.message || "Не удалось зарегистрироваться");
        }
      } else {
        setError(msg || "Не удалось войти");
      }
    } finally {
      setLoading(false);
    }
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
        {error ? <div style={{ color: "#fff" }}>{error}</div> : null}
        <button className="btn btn-success btn-xl" type="submit" disabled={loading}>
          Sign in /<br/>Sign up
        </button>
      </form>
    </div>
  );
}
