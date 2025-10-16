import React from "react";
import "./navbar.css";

const Navbar = () => {
    return (
        <nav className="ws-rail">
        <div className="ws-rail-top">
            <button className="ws-rail-btn" title="Menu">
                <i class="bi bi-chat-left-text-fill"></i>
            </button>
            <button className="ws-rail-btn" title="Estados">
                <i class="bi bi-opencollective"></i>
            </button>
            <button className="ws-rail-btn" title="Canales">
                <i class="bi bi-signal"></i>
            </button>
            <button className="ws-rail-btn" title="Contactos">
                <i class="bi bi-people-fill"></i>
            </button>
        </div>

        <div className="ws-rail-bottom">
            <button className="ws-rail-btn" title="Configuracion">
                <i className="bi bi-gear"></i>
            </button>
            <img className="ws-rail-avatar" src="/perfil.jpg" alt="Usuario" />
        </div>
        </nav>
    );
};

export default Navbar;