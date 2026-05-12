import ContactItem from './ContactItem'

function ContactList({ contacts, onDelete, onEdit }) {
  if (contacts.length === 0) {
    return <p>Aucun contact pour le moment !</p>
  }

  return (
    <div className="contact-list">
      {contacts.map(contact => (
        <ContactItem
          key={contact.id}
          contact={contact}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}

export default ContactList