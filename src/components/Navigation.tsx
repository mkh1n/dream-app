// app/components/Navigation.tsx (клиентский компонент)
'use client';

import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();
  
  // Функция для проверки активного пути
  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  return (
    <>
      {/* Десктопная навигация (только для больших экранов) */}
      <nav className="desktop-nav">
        <div className="desktop-nav-content">
          <div className="desktop-nav-items">
            <a href="/" className={`nav-item ${isActive("/") ? "active" : ""}`}>Home</a>
            <a href="/history" className={`nav-item ${isActive("/history") ? "active" : ""}`}>History</a>
            <a href="/" className="nav-logo">DreamJournal</a>
            <a href="/profile" className={`nav-item ${isActive("/profile") ? "active" : ""}`}>Profile</a>
            <a href="/friends" className={`nav-item ${isActive("/friends") ? "active" : ""}`}>Friends</a>
          </div>
        </div>
      </nav>

      {/* Мобильная навигация (только для маленьких экранов) */}
      <nav className="mobile-nav">
        <a href="/" className={`mobile-nav-item ${isActive("/") ? "active" : ""}`}>
          <svg className="nav-icon" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          <span>Home</span>
        </a>

        <a href="/history" className={`mobile-nav-item ${isActive("/history") ? "active" : ""}`}>
          <svg className="nav-icon" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 3L13.4302 8.31181C13.6047 8.96 13.692 9.28409 13.8642 9.54905C14.0166 9.78349 14.2165 9.98336 14.451 10.1358C14.7159 10.308 15.04 10.3953 15.6882 10.5698L21 12L15.6882 13.4302C15.04 13.6047 14.7159 13.692 14.451 13.8642C14.2165 14.0166 14.0166 14.2165 13.8642 14.451C13.692 14.7159 13.6047 15.04 13.4302 15.6882L12 21L10.5698 15.6882C10.3953 15.04 10.308 14.7159 10.1358 14.451C9.98336 14.2165 9.78349 14.0166 9.54905 13.8642C9.28409 13.692 8.96 13.6047 8.31181 13.4302L3 12L8.31181 10.5698C8.96 10.3953 9.28409 10.308 9.54905 10.1358C9.78349 9.98336 9.98336 9.78349 10.1358 9.54905C10.308 9.28409 10.3953 8.96 10.5698 8.31181L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>History</span>
        </a>

        <a href="/new" className="new-button">
          <div className="new-button-icon">+</div>
        </a>

        <a href="/profile" className={`mobile-nav-item ${isActive("/profile") ? "active" : ""}`}>
          <svg className="nav-icon" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
          <span>Profile</span>
        </a>

        <a href="/friends" className={`mobile-nav-item ${isActive("/friends") ? "active" : ""}`}>
          <svg className="nav-icon" fill="currentColor" viewBox="0 0 20 20">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
          </svg>
          <span>Friends</span>
        </a>
      </nav>
    </>
  );
}