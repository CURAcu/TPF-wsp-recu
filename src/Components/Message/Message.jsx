import './message.css'

function Message(props) {
    const sideClass = props.author === 'YO' 
        ? 'message-der' 
        : 'message-izq'

    return (
        <div className={`message ${sideClass}`}>
            <div>
                <span>{props.author}</span>
                <p>{props.content}</p>
                <span>{props.timestamp}</span>
                <hr />
            </div>
        </div>
    )
}

export default Message