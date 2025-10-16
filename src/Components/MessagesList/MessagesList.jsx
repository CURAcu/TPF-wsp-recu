import './messagesList.css'
import Message from '../Message/Message'

export default function MessagesList({ messages }) {
    return (
        <div className="MessagesList">
            {messages.map(m => (
                <Message
                    key={m.id}
                    author={m.author}
                    content={m.content}
                    timestamp={m.timestamp}
                />
            ))}
        </div>
    )
}