import './homeScreen.css'
import React from 'react'
import ContactList from '../../Components/ContactList/ContactList'
import Navbar from '../../Components/Navbar/Navbar'

const HomeScreen = () => {
    return (
        <div className="home-screen">
            <Navbar/>
            <aside className="ws-sidebar">
                <header className="ws-header">
                    <span className="ws-title">FatigApp</span>
                    <div className="ws-actions">
                        <i class="bi bi-person-plus-fill"></i>
                        <i className="bi bi-three-dots-vertical"></i>
                    </div>
                </header>

                <div className="ws-search">
                    <i className="ws-search-icon">
                        <i class="bi bi-search"></i>
                    </i>
                    <input
                        type="text"
                        placeholder="Buscar un chat o iniciar uno nuevo" readOnly/>
                </div>

                <div className="ws-chips">
                    <button className="ws-chip ws-chip--active">Todos</button>
                    <button className="ws-chip">No leídos</button>
                    <button className="ws-chip">Favoritos</button>
                    <button className="ws-chip">Grupos</button>
                </div>

                <div className="ws-contacts">
                    <ContactList />
                </div>
            </aside>

            <section className="ws-empty">
                <div className="ws-empty-content">
                    <img src="/inicio.svg" alt="Icono" />
                    <h2>Descarga FatigApp para Windows</h2>
                    <p>
                        Descarga la aplicación para Windows y fatiga gente, comparte pantalla y disfruta de una experiencia más rápida.
                    </p>
                    <button type="button"
                    className="ws-btn">Descargar
                    </button>
                </div>
            </section>
        </div>
    )
}

export default HomeScreen