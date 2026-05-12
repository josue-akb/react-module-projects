import { useState, useEffect } from 'react'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import './App.css'

const API_URL = 'http://localhost:3001/contacts'

function App() {
  const [contacts, setContacts] = useState([])
  const [contactToEdit, setContactToEdit] = useState(null)

  // Charger les contacts au démarrage
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setContacts(data))
  }, [])

  // Ajouter un contact
  const addContact = (formData) => {
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(newContact => setContacts([...contacts, newContact]))
  }

  // Modifier un contact
  const updateContact = (formData) => {
    fetch(`${API_URL}/${formData.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(updated => {
        setContacts(contacts.map(c => c.id === updated.id ? updated : c))
        setContactToEdit(null)
      })
  }

  // Supprimer un contact
  const deleteContact = (id) => {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(() => setContacts(contacts.filter(c => c.id !== id)))
  }

  return (
    <div className="app">
      <h1>📇 Carnet de Contacts</h1>
      <ContactForm
        onAdd={addContact}
        onUpdate={updateContact}
        contactToEdit={contactToEdit}
        setContactToEdit={setContactToEdit}
      />
      <ContactList
        contacts={contacts}
        onDelete={deleteContact}
        onEdit={setContactToEdit}
      />
    </div>
  )
}

export default App