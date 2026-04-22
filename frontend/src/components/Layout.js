import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div className="app" id="top">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} ClearFlow Plumbing. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;
