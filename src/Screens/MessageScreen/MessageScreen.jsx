import './messageScreen.css'

import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../Components/Navbar/Navbar'
import ContactList from '../../Components/ContactList/ContactList'
import MessagesList from '../../Components/MessagesList/MessagesList'
import NewMessageForm from '../../Components/NewMessageForm/NewMessageForm'
import { ContactDetailContext } from '../../Context/contactDetailContext'

const MessageScreen = () => {
    const navigate = useNavigate()
    const { contactDetailed, onCreateNewMessage } = useContext(ContactDetailContext)

    if (!contactDetailed) return
        <span>...</span>

    return (
        <div className="chat-screen">
            <Navbar/>
            <aside className="chat-sidebar">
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
                    <input type="text"
                    placeholder="Buscar un chat o iniciar uno nuevo" readOnly />
                </div>

                <div className="ws-chips">
                    <button type="button"
                    className="ws-chip ws-chip--active">Todos</button>
                    <button type="button" 
                    className="ws-chip">No leídos</button>
                    <button type="button" 
                    className="ws-chip">Favoritos</button>
                    <button type="button" 
                    className="ws-chip">Grupos</button>
                </div>

                <div className="ws-contacts">
                    <ContactList />
                </div>
            </aside>

            <section className="chat-area">
                <header className="chat-header">
                    <div className="chat-header-info">
                        <button type="button"
                        className="back-btn" onClick={() => navigate('/')}>
                            <i className="bi bi-arrow-left"></i>
                        </button>
                        <img src={contactDetailed.profile_img} alt={contactDetailed.name} />
                        <div>
                            <h2>{contactDetailed.name}</h2>
                            <span className="chat-status">{contactDetailed.last_time_connected}</span>
                        </div>
                    </div>
                    <div className="chat-header-actions">
                        <i class="bi bi-camera-video-fill"></i>
                        <i class="bi bi-search"></i>
                        <i className="bi bi-three-dots-vertical"></i>
                    </div>
                </header>

                <div className="chat-background">
                    <MessagesList messages={contactDetailed.messages} />
                </div>

                <footer className="chat-footer">
                    <NewMessageForm onCreateNewMessage={onCreateNewMessage} />
                </footer>
            </section>
        </div>
    )
}

export default MessageScreen