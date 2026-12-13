import { Helmet } from 'react-helmet-async'
const site = import.meta.env.VITE_SITE_URL || 'https://aboyi-knowledge-point.netlify.app'
export default function SEO({ title, description, path='', type='website' }) {
  const fullTitle = title ? `${title} | Aboyi Knowledge Point` : 'Aboyi Knowledge Point | Learn Something Useful Every Day'
  const desc = description || 'Useful knowledge, practical guides, technology explainers and learning resources in English and Hausa.'
const canonical = `${site.replace(/\/$/, '')}${path}`
  return <Helmet>
    <title>{fullTitle}</title><meta name="description" content={desc}/>
    <link rel="canonical" href={canonical}/><meta property="og:type" content={type}/>
    <meta property="og:title" content={fullTitle}/><meta property="og:description" content={desc}/>
    <meta property="og:url" content={canonical}/><meta name="twitter:card" content="summary_large_image"/>
    <script type="application/ld+json">{JSON.stringify({ '@context':'https://schema.org', '@type':'Organization', name:'Aboyi Knowledge Point', url:site })}</script>
  </Helmet>
}