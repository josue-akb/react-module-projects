import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const app = express()
app.use(cors())
app.use(express.json())

const SECRET = 'secret123'

// Données en mémoire
let users = []
let articles = []
let nextUserId = 1
let nextArticleId = 1

// Middleware pour vérifier le token JWT
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'Token manquant' })
  try {
    req.user = jwt.verify(token, SECRET)
    next()
  } catch {
    res.status(401).json({ message: 'Token invalide' })
  }
}

// INSCRIPTION
app.post('/register', async (req, res) => {
  const { email, password } = req.body
  if (users.find(u => u.email === email))
    return res.status(400).json({ message: 'Email déjà utilisé' })
  const hashed = await bcrypt.hash(password, 10)
  const user = { id: nextUserId++, email, password: hashed }
  users.push(user)
  res.status(201).json({ message: 'Inscription réussie' })
})

// CONNEXION
app.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = users.find(u => u.email === email)
  if (!user) return res.status(400).json({ message: 'Utilisateur introuvable' })
  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return res.status(400).json({ message: 'Mot de passe incorrect' })
  const token = jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '24h' })
  res.json({ token, user: { id: user.id, email: user.email } })
})

// GET tous les articles
app.get('/articles', (req, res) => {
  res.json(articles)
})

// GET un article
app.get('/articles/:id', (req, res) => {
  const article = articles.find(a => a.id === parseInt(req.params.id))
  if (!article) return res.status(404).json({ message: 'Article introuvable' })
  res.json(article)
})

// POST créer un article
app.post('/articles', authMiddleware, (req, res) => {
  const { title, content } = req.body
  const article = {
    id: nextArticleId++,
    title,
    content,
    author: req.user.email,
    authorId: req.user.id,
    date: new Date().toLocaleDateString('fr-FR')
  }
  articles.push(article)
  res.status(201).json(article)
})

// PUT modifier un article
app.put('/articles/:id', authMiddleware, (req, res) => {
  const id = parseInt(req.params.id)
  const article = articles.find(a => a.id === id)
  if (!article) return res.status(404).json({ message: 'Article introuvable' })
  if (article.authorId !== req.user.id)
    return res.status(403).json({ message: 'Non autorisé' })
  article.title = req.body.title
  article.content = req.body.content
  res.json(article)
})

// DELETE supprimer un article
app.delete('/articles/:id', authMiddleware, (req, res) => {
  const id = parseInt(req.params.id)
  const article = articles.find(a => a.id === id)
  if (!article) return res.status(404).json({ message: 'Article introuvable' })
  if (article.authorId !== req.user.id)
    return res.status(403).json({ message: 'Non autorisé' })
  articles = articles.filter(a => a.id !== id)
  res.json({ message: 'Article supprimé' })
})

app.listen(3002, () => {
  console.log('Serveur blog démarré sur http://localhost:3002')
})