import { starterArticles } from '../data/articles'
import { hasSupabase, supabase } from './supabase'
export async function getArticles() {
  if (!hasSupabase) return starterArticles
  const { data, error } = await supabase.from('articles').select('*').eq('published', true).order('created_at', { ascending:false })
  if (error) { console.error(error); return starterArticles }
  return data?.length ? data : starterArticles
}
export async function getArticle(slug) {
  const all = await getArticles()
  return all.find(a => a.slug === slug) || null
}
export function slugify(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')
}
