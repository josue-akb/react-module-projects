import { useState, useEffect } from 'react'

function ContactForm({ onAdd, onUpdate, contactToEdit, setContactToEdit }) {
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    telephone: ''
  })

  useEffect(() => {
    if (contactToEdit) {
      setFormData(contactToEdit)
    } else {
      setFormData({ prenom: '', nom: '', email: '', telephone: '' })
    }
  }, [contactToEdit])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.prenom.trim() === '' || formData.nom.trim() === '') return
    if (contactToEdit) {
      onUpdate(formData)
    } else {
      onAdd(formData)
    }
    setFormData({ prenom: '', nom: '', email: '', telephone: '' })
    setContactToEdit(null)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{contactToEdit ? 'Modifier le contact' : 'Ajouter un contact'}</h2>
      <input
        type="text"
        name="prenom"
        placeholder="Prenom"
        value={formData.prenom}
        onChange={handleChange}
      />
      <input
        type="text"
        name="nom"
        placeholder="Nom"
        value={formData.nom}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />
      <input
        type="tel"
        name="telephone"
        placeholder="Telephone"
        value={formData.telephone}
        onChange={handleChange}
      />
      <div className="form-buttons">
        <button type="submit">{contactToEdit ? 'Modifier' : 'Ajouter'}</button>
        {contactToEdit && (
          <button type="button" onClick={() => setContactToEdit(null)}>
            Annuler
          </button>
        )}
      </div>
    </form>
  )
}

export default ContactForm