import React from "react";
import { Link } from "react-router-dom";

export default function Profile(){
  const user = { name:"Ryan Gosling", age:25, sex:"Male", bio:"I love Calculus and Jenna Ortega" };

  return (
    <main>
      <div className="container profile-page">
        <div className="profile">
          <div className="avatar avatar-xl" style={{background:"#E84B3C"}}>R</div>
          <div className="profile_info">
            <div><b>Nickname:</b> {user.name}</div>
            <div><b>Age:</b> {user.age}</div>
            <div><b>Sex:</b> {user.sex}</div>
            <div><b>Bio:</b> {user.bio}</div>
          </div>
        </div>

        <h2 style={{margin:"20px 0 10px"}}>Completed</h2>
        <div className="progress">
          <div className="progress_fill" style={{width:"75%"}}>
            <span>75%</span>
          </div>
        </div>

        <div className="profile-actions">
          <Link to="/challenge-list" className="btn btn-primary btn-xl btn-pill btn-wide">
            Challenge’s List
          </Link>
          <Link to="/create-challenge" className="btn btn-primary btn-xl btn-pill btn-wide">
            Create challenge
          </Link>
        </div>
      </div>
    </main>
  );
}