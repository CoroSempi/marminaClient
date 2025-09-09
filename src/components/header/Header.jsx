import React from "react";
import "./header.css";

export default function Header() {
  return (
    <header className="site-header" dir="rtl" aria-label="رأس الصفحة">
      <div className="header-container">
        <div className="greeting">
          <span>أهلا بيك </span>
          <span className="sub"> ,نورت المكان!</span>
        </div>

        <div className="logo">
          <img src="/logo.png" alt="شعار الموقع" className="logo-img" />
        </div>
      </div>
    </header>
  );
}
