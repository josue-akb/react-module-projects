import { useState } from 'react'

function ArticleForm({ onSubmit, initialData }) {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    content: initialData?.content || ''
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (formData.title.trim() === '')
      newErrors.title = 'Le titre est obligatoire'
    if (formData.content.trim() === '')
      newErrors.content = 'Le contenu est obligatoire'
    return newErrors
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="article-form">
      <div className="form-group">
        <label>Titre</label>
        <input
          type="text"
          name="title"
          placeholder="Titre de l'article"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label>Contenu</label>
        <textarea
          name="content"
          placeholder="Contenu de l'article"
          value={formData.content}
          onChange={handleChange}
          rows={8}
        />
        {errors.content && <span className="error">{errors.content}</span>}
      </div>

      <button type="submit" className="btn-submit">
        {initialData ? 'Modifier' : 'Publier'}
      </button>
    </form>
  )
}

export default ArticleForm