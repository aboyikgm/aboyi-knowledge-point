import fs from 'node:fs'
import { starterArticles } from '../src/data/articles.js'
const site = (process.env.VITE_SITE_URL || 'https://aboyi-knowledge-point.netlify.app').replace(/\/$/, '')
const routes = ['/', '/about', '/contact', '/privacy-policy', '/terms', '/disclaimer', '/blog', '/categories']
const paths = [...routes, ...starterArticles.map(article => `/article/${article.slug}`)]
const urls = paths.map(path => `<url><loc>${site}${path}</loc><changefreq>weekly</changefreq><priority>${path === '/' ? '1.0' : '0.6'}</priority></url>`).join('')
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)
