import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./ui/components/Sidebar.jsx";
import Home from "./ui/pages/Home.jsx";
import Explore from "./ui/pages/Explore.jsx";
import Profile from "./ui/pages/Profile.jsx";
import Find from "./ui/pages/Find.jsx";
import Settings from "./ui/pages/Settings.jsx";
import Logout from "./ui/pages/Logout.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />
        <div className="layout__main">
          <Routes>
            <Route path="/"         element={<Home />} />
            <Route path="/explore"  element={<Explore />} />
            <Route path="/profile"  element={<Profile />} />
            <Route path="/find"     element={<Find />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/logout"   element={<Logout />} />
            <Route path="*"         element={<Home />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}