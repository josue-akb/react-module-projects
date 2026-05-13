import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getArticle, deleteArticle } from '../lib/api'
import { useAuth } from '../context/AuthContext'

function ArticleDetail() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    getArticle(id).then(data => setArticle(data))
  }, [id])

  const handleDelete = async () => {
    if (confirm('Supprimer cet article ?')) {
      await deleteArticle(id)
      navigate('/')
    }
  }

  if (!article) return <p className="loading">Chargement...</p>

  return (
    <div className="page">
      <div className="article-detail">
        <h1>{article.title}</h1>
        <div className="article-meta">
          <span> {article.author}</span>
          <span> {article.date}</span>
        </div>
        <p className="article-content">{article.content}</p>

        {user && user.id === article.authorId && (
          <div className="article-actions">
            <Link to={`/edit/${article.id}`} className="btn-edit">
              Modifier
            </Link>
            <button onClick={handleDelete} className="btn-delete">
              Supprimer
            </button>
          </div>
        )}

        <Link to="/" className="btn-back">← Retour</Link>
      </div>
    </div>
  )
}

export default ArticleDetail