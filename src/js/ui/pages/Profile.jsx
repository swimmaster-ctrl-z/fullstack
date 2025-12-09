import React from "react";
import { Link } from "react-router-dom";

export default function Profile(){
  const user = {
    name: "Ryan Gosling",
    age: 25,
    sex: "Male",
    bio: "I love Calculus and Jenna Ortega",
    avatar_color: "#E84B3C",
  };
  const progress = 75;

  return (
    <main>
      <div className="container profile-page">
        <div className="profile" style={{ marginBottom: 16 }}>
          {/* динамика только цвет фона */}
          <span className="avatar avatar-xl" style={{ background: user.avatar_color }}>
            {user.name[0]}
          </span>

          <div className="profile_info">
            <div><b>Nickname:</b> {user.name}</div>
            <div><b>Age:</b> {user.age}</div>
            <div><b>Sex:</b> {user.sex}</div>
            <div><b>Bio:</b> {user.bio}</div>
          </div>
        </div>

        <h2 className="section-title">Completed</h2>
        <div className="progress">
          {/* динамика только ширина прогресса */}
          <div className="progress_fill" style={{ width: `${progress}%` }}>
            <span>{progress}%</span>
          </div>
        </div>

        {/* две кнопки прижаты вниз и разнесены */}
        <div className="profile-actions">
          <Link to="/challenge-list" className="btn btn-primary btn-md btn-pill btn-wide-narrow">
            Challenge’s List
          </Link>
          <Link to="/create-challenge" className="btn btn-primary btn-md btn-pill btn-wide-narrow">
            Create challenge
          </Link>
        </div>
      </div>
    </main>
  );
}