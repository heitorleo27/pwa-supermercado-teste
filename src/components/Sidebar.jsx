import React from "react";
import "./Sidebar.css";

export default function Sidebar({ open, onClose, user, onLogout, onChangeStore }) {
  return (
    <>
      {/* BACKDROP */}
      {open && <div className="sidebar-backdrop" onClick={onClose} />}

      {/* SIDEBAR */}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <h2>Menu</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="sidebar-user">
          <p className="user-name">{user?.nome || "Usuário"}</p>
          <p className="user-email">{user?.email}</p>
        </div>

        <nav className="sidebar-nav">
          <button className="nav-item" onClick={onChangeStore}>
            Trocar Loja
          </button>

          <button className="nav-item" onClick={onLogout}>
            Sair
          </button>
        </nav>
      </aside>
    </>
  );
}
