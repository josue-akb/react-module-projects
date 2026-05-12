import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

let contacts = [
  { id: 1, prenom: 'Jean', nom: 'Dupont', email: 'jean.dupont@email.com', telephone: '0612345678' },
  { id: 2, prenom: 'Marie', nom: 'Martin', email: 'marie.martin@email.com', telephone: '0698765432' },
]

// GET - Récupérer tous les contacts
app.get('/contacts', (req, res) => {
  res.json(contacts)
})

// POST - Ajouter un contact
app.post('/contacts', (req, res) => {
  const newContact = { id: Date.now(), ...req.body }
  contacts.push(newContact)
  res.status(201).json(newContact)
})

// PUT - Modifier un contact
app.put('/contacts/:id', (req, res) => {
  const id = parseInt(req.params.id)
  contacts = contacts.map(c => c.id === id ? { ...c, ...req.body } : c)
  res.json(contacts.find(c => c.id === id))
})

// DELETE - Supprimer un contact
app.delete('/contacts/:id', (req, res) => {
  const id = parseInt(req.params.id)
  contacts = contacts.filter(c => c.id !== id)
  res.json({ message: 'Contact supprimé' })
})

app.listen(3001, () => {
  console.log('Serveur démarré sur http://localhost:3001')
})