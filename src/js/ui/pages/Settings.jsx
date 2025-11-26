import React from "react";

export default function Settings(){
  return (
    <main>
      <div className="container">
        <h1 className="page-title">Settings</h1>
        <form className="form-stack">
          <input className="field" placeholder="Change nickname" />
          <input className="field" placeholder="Change age" />
          <input className="field" placeholder="Change male" />
          <input className="field" type="password" placeholder="Change password" />
          <button className="btn btn-success btn-xl" type="button">Apply changes</button>
        </form>
      </div>
    </main>
  );
}