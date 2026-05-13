import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getArticles, deleteArticle } from '../lib/api'
import { useAuth } from '../context/AuthContext'

function MyArticles() {
  const [articles, setArticles] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    getArticles().then(data => {
      const myArticles = data.filter(a => a.authorId === user.id)
      setArticles(myArticles)
    })
  }, [])

  const handleDelete = async (id) => {
    if (confirm('Supprimer cet article ?')) {
      await deleteArticle(id)
      setArticles(articles.filter(a => a.id !== id))
    }
  }

  return (
    <div className="page">
      <h1>📄 Mes articles</h1>
      {articles.length === 0 ? (
        <div className="empty">
          <p>Vous n'avez pas encore d'articles.</p>
          <Link to="/create" className="btn-submit">Créer un article</Link>
        </div>
      ) : (
        <div className="my-articles-list">
          {articles.map(article => (
            <div key={article.id} className="my-article-item">
              <div className="my-article-info">
                <h2>{article.title}</h2>
                <span> {article.date}</span>
              </div>
              <div className="article-actions">
                <Link to={`/article/${article.id}`} className="btn-read">
                  Voir
                </Link>
                <Link to={`/edit/${article.id}`} className="btn-edit">
                  Modifier
                </Link>
                <button
                  onClick={() => handleDelete(article.id)}
                  className="btn-delete">
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyArticles