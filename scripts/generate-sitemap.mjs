import fs from 'node:fs'
import { starterArticles } from '../src/data/articles.js'

// Load local .env values when running the build on your computer.
if (fs.existsSync('.env')) {
  const envFile = fs.readFileSync('.env', 'utf8')

  for (const line of envFile.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)

    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].trim().replace(/^["']|["']$/g, '')
    }
  }
}

const site = (
  process.env.VITE_SITE_URL ||
  'https://aboyi-knowledge-point.netlify.app'
).replace(/\/$/, '')

const routes = [
  '/',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/disclaimer',
  '/blog',
  '/categories'
]

let articles = starterArticles

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY

// Fetch all published articles from Supabase.
if (supabaseUrl && supabaseKey) {
  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/articles?select=slug&published=eq.true`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`
        }
      }
    )

    if (!response.ok) {
      throw new Error(`Supabase returned status ${response.status}`)
    }

    const data = await response.json()

    if (Array.isArray(data)) {
      articles = data
      console.log(`Found ${articles.length} published Supabase articles.`)
    }
  } catch (error) {
    console.error('Could not fetch Supabase articles:', error.message)
    console.log('Using starter articles as a fallback.')
  }
} else {
  console.log('Supabase environment variables not found. Using starter articles.')
}

// Remove duplicate or empty slugs.
const slugs = [
  ...new Set(
    articles
      .map(article => article.slug)
      .filter(Boolean)
  )
]

// Add article URLs to the static pages.
const paths = [
  ...routes,
  ...slugs.map(slug => `/article/${encodeURIComponent(slug)}`)
]

// Escape special XML characters.
const escapeXml = value =>
  String(value).replace(/[<>&'"]/g, character => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;'
  })[character])

const urls = paths.map(path => `
  <url>
    <loc>${escapeXml(site + path)}</loc>
    <changefreq>weekly</changefreq>
    <priority>${path === '/' ? '1.0' : '0.6'}</priority>
  </url>
`).join('')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`

fs.writeFileSync('public/sitemap.xml', sitemap)

console.log(`Sitemap generated with ${paths.length} URLs.`)