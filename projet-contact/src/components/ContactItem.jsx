function ContactItem({ contact, onDelete, onEdit }) {
  return (
    <div className="contact-item">
      <div className="contact-info">
        <h3>{contact.prenom} {contact.nom}</h3>
        <p>📧 {contact.email}</p>
        <p>📞 {contact.telephone}</p>
      </div>
      <div className="contact-buttons">
        <button className="btn-edit" onClick={() => onEdit(contact)}>
          Modifier
        </button>
        <button className="btn-delete" onClick={() => onDelete(contact.id)}>
          Supprimer
        </button>
      </div>
    </div>
  )
}

export default ContactItem