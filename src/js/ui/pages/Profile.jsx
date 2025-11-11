import React from "react";
import { useNavigate } from "react-router-dom";

export default function Profile(){
  const nav = useNavigate();

  return (
    <main>
      <div className="container">
        <div className="stack">
          <div>
            <div className="profile" style={{marginBottom:16}}>
              <span className="avatar avatar-xl" style={{background:"#E84B3C"}}>R</span>
              <div className="profile_info">
                <div>Nickname: Ryan Gosling</div>
                <div>Age: 25</div>
                <div>Sex: Male</div>
                <div>Bio: I love Calculus and Jenna Ortega</div>
              </div>
            </div>

            <h2 style={{marginTop:8}}>Completed</h2>
            <div className="progress" style={{marginTop:6}}>
              <div className="progress_fill" style={{width:"75%"}}>
                <span>75%</span>
              </div>
            </div>
          </div>

          <div className="stack_grow" />

          <div className="actions-row" style={{marginTop:12}}>
            <button className="btn btn-primary btn-xl" onClick={()=>nav("/challenge-list")}>
              Challenge’s List
            </button>
            <button className="btn btn-primary btn-xl" onClick={()=>nav("/create-challenge")}>
              Create challenge
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}