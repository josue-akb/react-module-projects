import { useNavigate } from 'react-router-dom'
import ArticleForm from '../components/ArticleForm'
import { createArticle } from '../lib/api'

function CreateArticle() {
  const navigate = useNavigate()

  const handleSubmit = async (formData) => {
    const article = await createArticle(formData)
    navigate(`/article/${article.id}`)
  }

  return (
    <div className="page">
      <h1>✏️ Nouvel article</h1>
      <ArticleForm onSubmit={handleSubmit} />
    </div>
  )
}

export default CreateArticle