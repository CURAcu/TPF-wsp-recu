import './newMessageForm.css'
import { useState } from 'react'

export default function NewMessageForm({ onCreateNewMessage }) {
    const [text, setText] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        const value = text.trim()
        if (!value) return
        onCreateNewMessage(value)
        setText("")
    }

    return (
        <form className="new-message-form" onSubmit={handleSubmit}>
            <i class="bi bi-plus-lg"></i>
            <input
                type="text"
                placeholder="Escribe un mensaje"
                value={text}
                onChange={e => setText(e.target.value)}
            />
            <button type="submit">
                <i className="bi bi-cursor-fill"></i>
            </button>
        </form>
    )
}