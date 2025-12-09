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
import RequireAuth from "./ui/auth/RequireAuth";
import { AuthProvider } from "./ui/auth/AuthContext";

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
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
          </Route>
          <Route
            element={
              <RequireAuth>
                <ShellLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Home />} />
            <Route path="profile" element={<Profile />} />
            <Route path="users/:id" element={<Profile />} />
            <Route path="users/:id/challenge-list" element={<ChallengesList />} />
            <Route path="find" element={<Find />} />
            <Route path="search" element={<Find />} />
            <Route path="settings" element={<Settings />} />

            <Route path="challenge-list" element={<ChallengesList />} />
            <Route path="create-challenge" element={<CreateChallenge />} />
            <Route path="challenge/:id" element={<ChallengePage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
