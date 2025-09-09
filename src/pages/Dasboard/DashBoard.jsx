import React from "react";
import "./dashboard.css";
import { Outlet, Link } from "react-router-dom";

export default function DashBoard() {
  return (
    <div>
      <div className="admin-links">
        <Link to="prizeForm">➕ أضافة جائزة</Link>
        <Link to="usersList">👥 الطلاب المسجلين</Link>
        <Link to="prizeList">🏆 الجوائز</Link>
      </div>
      <Outlet />
    </div>
  );
}
