import { Link } from 'react-router-dom'

function ArticleCard({ article }) {
  return (
    <div className="article-card">
      <h2>{article.title}</h2>
      <div className="article-meta">
        <span>✍️ {article.author}</span>
        <span>📅 {article.date}</span>
      </div>
      <p className="article-preview">
        {article.content.length > 150
          ? article.content.substring(0, 150) + '...'
          : article.content}
      </p>
      <Link to={`/article/${article.id}`} className="btn-read">
        Lire la suite →
      </Link>
    </div>
  )
}

export default ArticleCard