import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock3 } from 'lucide-react'
export default function ArticleCard({article}) { return <article className="article-card">
 <div className="card-visual"><span>{article.category}</span><div className="visual-mark">AKP</div></div>
 <div className="card-body"><div className="meta">{article.language} <i/> {new Date(article.created_at).toLocaleDateString()}</div>
 <h3><Link to={`/article/${article.slug}`}>{article.title}</Link></h3><p>{article.excerpt}</p>
 <Link className="read-link" to={`/article/${article.slug}`}>Read article <ArrowUpRight size={16}/></Link></div></article> }