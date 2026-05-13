import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ArticleForm from '../components/ArticleForm'
import { getArticle, updateArticle } from '../lib/api'
import { useAuth } from '../context/AuthContext'

function EditArticle() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    getArticle(id).then(data => {
      // Vérifier que l'utilisateur est bien l'auteur
      if (data.authorId !== user.id) {
        navigate('/')
      } else {
        setArticle(data)
      }
    })
  }, [id])

  const handleSubmit = async (formData) => {
    await updateArticle(id, formData)
    navigate(`/article/${id}`)
  }

  if (!article) return <p className="loading">Chargement...</p>

  return (
    <div className="page">
      <h1>✏️ Modifier l'article</h1>
      <ArticleForm onSubmit={handleSubmit} initialData={article} />
    </div>
  )
}

export default EditArticle