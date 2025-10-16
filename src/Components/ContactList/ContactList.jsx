import './contactList.css'
import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ContactListContext } from '../../Context/contactListContext'

const ContactList = () => {
    const {
        contactList,
    } = useContext(ContactListContext)

    return (
        <div className="contact-list">
            <Contacts contactList={contactList} />
        </div>
    )
}

const Contacts = ({ contactList }) => {
    return (
        <div>
            {
                contactList.length === 0 
                ? <span>...</span>
                : contactList.map((contact) => (
                    <ContactItem
                    contact={contact}
                    key={contact.id}
                    />
                ))
            }
        </div>
    )
}

const ContactItem = ({ contact }) => {
    return (
        <Link to={'/contacto/' + contact.id} className="contact-card">
            <img src={contact.profile_img} alt={contact.name} />
            <div>
                <h2>{contact.name}</h2>
                <span>...</span>
            </div>
        </Link>
    )
}

export default ContactList