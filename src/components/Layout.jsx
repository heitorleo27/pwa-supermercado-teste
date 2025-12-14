import { useState } from "react";
import Sidebar from "./Sidebar";
import "./Layout.css";

export default function Layout({ user, onLogout, onChangeStore, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="layout-container">

      {/* Botão hamburguer */}
      <button className="hamburger-btn" onClick={() => setOpen(true)}>
        ☰
      </button>

      {/* Sidebar */}
      <Sidebar
        open={open}
        onClose={() => setOpen(false)}
        user={user}
        onLogout={onLogout}
        onChangeStore={onChangeStore}
      />

      {/* Conteúdo principal */}
      <main className="layout-main">
        {children}
      </main>
    </div>
  );
}
