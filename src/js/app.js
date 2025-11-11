import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate,
} from "react-router-dom";

import Sidebar from "./ui/components/Sidebar";

import Home from "./ui/pages/Home";
import Profile from "./ui/pages/Profile";
import Find from "./ui/pages/Find";
import Settings from "./ui/pages/Settings";
import Login from "./ui/pages/Login";
import ChallengePage from "./ui/pages/ChallengePage";
import CreateChallenge from "./ui/pages/CreateChallenge";
import ChallengesList from "./ui/pages/ChallengesList";

function ShellLayout() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="layout_main">
        <Outlet />
      </div>
    </div>
  );
}

function AuthLayout() {
  return (
    <div className="auth-screen">
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<ShellLayout />}>
          <Route index element={<Home />} />
          <Route path="profile" element={<Profile />} />
          <Route path="find" element={<Find />} />
          <Route path="search" element={<Find />} />
          <Route path="settings" element={<Settings />} />

          <Route path="challenge-list" element={<ChallengesList />} />
          <Route path="create-challenge" element={<CreateChallenge />} />
          <Route path="challenge" element={<ChallengePage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}