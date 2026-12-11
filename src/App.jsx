import { useEffect, useMemo, useState } from 'react'
import { Routes, Route, Link, useParams, useSearchParams, Navigate } from 'react-router-dom'
import { Search, ArrowRight, Sparkles, Mail, Send, LogIn, Plus, Pencil, Trash2, LogOut } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import SEO from './components/SEO'
import ArticleCard from './components/ArticleCard'
import AdSlot from './components/AdSlot'
import { starterArticles } from './data/articles'
import { getArticles, slugify } from './lib/content'
import { hasSupabase, supabase } from './lib/supabase'
import { LanguageProvider } from './context/LanguageContext'

function Shell({children,language,setLanguage}) { return <><Header language={language} setLanguage={setLanguage}/>{children}<Footer language={language} /></> }

function Home({ language = 'English' }) {
  const isHausa = language === 'Hausa'

  const [articles, setArticles] = useState(starterArticles)

  useEffect(() => {
    getArticles().then(setArticles)
  }, [])

  const featured = articles.filter(a => a.featured).slice(0, 3)

  return (
    <>
      <SEO />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">
              <Sparkles size={15} />
              {isHausa
                ? 'ILIMI • KOYON ABUBUWA • CI GABA'
                : 'KNOWLEDGE • LEARNING • GROWTH'}
            </div>

            <h1>
              {isHausa ? 'Gano ilimi.' : 'Discover knowledge.'}
              <br />
              <em>
                {isHausa ? 'Gina makomarka.' : 'Build your future.'}
              </em>
            </h1>

            <p>
              {isHausa
                ? 'Jagorori masu amfani da bayanai masu sauƙin fahimta domin taimaka maka ka koyi sabbin abubuwa.'
                : 'Practical guides, fresh ideas and clear explanations to help you learn, grow and make informed decisions.'}
            </p>

            <div className="hero-actions">
              <Link to="/blog" className="btn btn-primary">
                {isHausa ? 'Duba labarai' : 'Explore articles'}
                <ArrowRight size={18} />
              </Link>

              <Link to="/about" className="btn btn-ghost">
                {isHausa ? 'Game da mu' : 'About us'}
              </Link>
            </div>

            <div className="hero-note">
              <span className="dot" />
              {isHausa
                ? 'Sabbin dabaru da ilimi mai amfani kowane mako'
                : 'New ideas, useful knowledge, every week'}
            </div>
          </div>

          <div className="hero-art">
            <div className="art-circle circle-one" />
            <div className="art-circle circle-two" />

            <div className="book-stack">
              <div className="book book-a">
                {isHausa ? 'KOYA' : 'LEARN'}
              </div>
              <div className="book book-b">
                {isHausa ? 'GIRMA' : 'GROW'}
              </div>
              <div className="book book-c">
                {isHausa ? 'ƘIRƘIRA' : 'CREATE'}
              </div>
            </div>

            <div className="floating-note">
              {isHausa ? 'Ilimi' : 'Knowledge'}
              <br />
              <b>{isHausa ? 'yana buɗe ƙofofi.' : 'opens doors.'}</b>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              {isHausa ? 'ZAƁIN EDITA' : "EDITOR'S PICKS"}
            </div>

            <h2>
              {isHausa
                ? <>Ra'ayoyin da suka cancanci <em>bincike.</em></>
                : <>Ideas worth <em>exploring.</em></>}
            </h2>
          </div>

          <Link to="/blog" className="text-link">
            {isHausa ? 'Duba dukkan labarai' : 'View all articles'}
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="article-grid">
          {(featured.length ? featured : articles.slice(0, 3)).map(a => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </section>

      <section className="container">
        <AdSlot />
      </section>

      <section className="newsletter">
        <div className="container newsletter-inner">
          <div>
            <div className="eyebrow">
              {isHausa ? 'CI GABA DA KOYA' : 'KEEP LEARNING'}
            </div>

            <h2>
              {isHausa
                ? <>Son sani <em>ƙarfi ne.</em></>
                : <>Curiosity is a <em>superpower.</em></>}
            </h2>

            <p>
              {isHausa
                ? 'Binciki ilimi mai amfani kan fasaha, ilimi da rayuwar yau da kullum.'
                : 'Explore practical knowledge across technology, education and everyday life.'}
            </p>
          </div>

          <Link to="/categories" className="btn btn-light">
            {isHausa ? 'Duba rukunoni' : 'Browse categories'}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  )
}


function Blog({ language = 'English' }) {
  const isHausa = language === 'Hausa'
  const [articles, setArticles] = useState(starterArticles)
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')

  useEffect(() => {
    getArticles().then(setArticles)
  }, [])

  const cats = ['All', ...new Set(articles.map(a => a.category))]

  const filtered = articles.filter(a =>
    (cat === 'All' || a.category === cat) &&
    (a.title + ' ' + a.excerpt + ' ' + a.content)
      .toLowerCase()
      .includes(q.toLowerCase())
  )

  return (
    <main className="container page">
      <SEO
        title={isHausa ? 'Labarai' : 'Blog'}
        description={isHausa
          ? 'Karanta labarai da jagorori masu amfani.'
          : 'Browse practical learning articles and guides.'}
        path="/blog"
      />

      <div className="page-intro">
        <div className="eyebrow">
          {isHausa ? 'JARIDAR ILIMI' : 'THE KNOWLEDGE JOURNAL'}
        </div>

        <h1>
          {isHausa
            ? <>Koyi wani abu <em>sabo.</em></>
            : <>Learn something <em>new.</em></>}
        </h1>

        <p>
          {isHausa
            ? 'Jagorori masu amfani da sabbin dabaru don ci gaban yau da kullum.'
            : 'Thoughtful guides and useful ideas for everyday growth.'}
        </p>
      </div>

      <div className="filter-row">
        <div className="search-box">
          <Search size={18} />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder={isHausa ? 'Nemo labarai...' : 'Search articles...'}
          />
        </div>

        <select value={cat} onChange={e => setCat(e.target.value)}>
          <option value="All">{isHausa ? 'Duka' : 'All'}</option>
          {cats.filter(c => c !== 'All').map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="article-grid">
        {filtered.map(a => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>

      {!filtered.length && (
        <div className="empty-state">
          {isHausa
            ? 'Ba a sami labari ba. Gwada wani bincike.'
            : 'No articles found. Try another search.'}
        </div>
      )}
    </main>
  )
}


function Article({ language = 'English' }) {
  const isHausa = language === 'Hausa'
  const { slug } = useParams()
  const [article, setArticle] = useState(null)

  useEffect(() => {
    getArticles().then(a =>
      setArticle(a.find(x => x.slug === slug) || null)
    )
  }, [slug])

  if (!article) {
    return (
      <main className="container page">
        <SEO title={isHausa ? 'Ba a sami labari ba' : 'Article'} />
        <div className="empty-state">
          {isHausa ? 'Ba a sami labarin ba. ' : 'Article not found. '}
          <Link to="/blog">
            {isHausa ? 'Koma labarai' : 'Return to the blog'}
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="container article-page">
      <SEO
        title={article.title}
        description={article.excerpt}
        path={`/article/${article.slug}`}
        type="article"
      />

      <div className="article-top">
        <Link to="/blog" className="text-link">
          {isHausa ? '← Koma labarai' : '← Back to articles'}
        </Link>

        <div className="eyebrow">
          {article.category} · {article.language}
        </div>

        <h1>{article.title}</h1>
        <p className="article-excerpt">{article.excerpt}</p>

        <div className="meta">
          {isHausa ? 'Daga' : 'By'} {article.author}
          <i />
          {new Date(article.created_at).toLocaleDateString(
            isHausa ? 'ha-NG' : 'en-GB'
          )}
        </div>
      </div>

      <div className="article-layout">
        <article className="prose">
          {article.content.split('\n').map((line, i) =>
            line.startsWith('## ') ? (
              <h2 key={i}>{line.slice(3)}</h2>
            ) : line.trim() ? (
              <p key={i}>{line}</p>
            ) : null
          )}
        </article>

        <aside>
          <AdSlot />

          <div className="side-card">
            <b>{isHausa ? 'Ci gaba da bincike' : 'Keep exploring'}</b>
            <p>
              {isHausa
                ? 'Gano karin ilimi da jagorori masu amfani.'
                : 'Discover more practical knowledge and guides.'}
            </p>
            <Link to="/categories" className="text-link">
              {isHausa ? 'Duba rukuni →' : 'Browse categories →'}
            </Link>
          </div>
        </aside>
      </div>
    </main>
  )
}


function About({ language = 'English' }) {
  const isHausa = language === 'Hausa'

  return (
    <main className="container page narrow">
      <SEO
        title={isHausa ? 'Game da Mu' : 'About'}
        path="/about"
      />

      <div className="eyebrow">
        {isHausa ? 'MANUFARMU' : 'OUR PURPOSE'}
      </div>

      <h1>
        {isHausa
          ? <>Ilimi ya kamata ya kasance <em>a sauƙaƙe.</em></>
          : <>Knowledge should be <em>within reach.</em></>}
      </h1>

      <p className="lead">
        {isHausa
          ? 'Aboyi Knowledge Point dandali ne mai zaman kansa na ilmantarwa da bayanai, wanda aka ƙirƙira domin sauƙaƙa gano da fahimtar ilimi mai amfani.'
          : 'Aboyi Knowledge Point is an independent learning and information platform created to make useful knowledge easier to discover and understand.'}
      </p>

      <h2>{isHausa ? 'Abubuwan da muke wallafawa' : 'What we publish'}</h2>

      <p>
        {isHausa
          ? 'Muna wallafa kayan ilimi masu amfani, bayanai kan fasaha, jagororin amfani da fasahar zamani da bayanai masu amfani ga rayuwar yau da kullum. Manufarmu ita ce bayyana ra\'ayoyi cikin sauƙi da ƙarfafa koyon ilimi na tsawon rayuwa cikin Turanci da Hausa.'
          : 'We publish practical educational resources, technology explainers, digital literacy guides and useful information for everyday life. Our goal is to explain ideas clearly and encourage lifelong learning in English and Hausa.'}
      </p>

      <h2>{isHausa ? 'Alƙawarinmu na edita' : 'Our editorial promise'}</h2>

      <p>
        {isHausa
          ? 'Muna ƙoƙarin tabbatar da bayyananniyar magana, amfani da ingancin bayanai. Ya kamata labarai su kasance na asali, a duba su kafin wallafawa, kuma a sabunta su idan muhimman bayanai sun canza. Masu karatu su tabbatar da shawarwarin ƙwararru daga ƙwararrun masana idan ya dace.'
          : 'We aim for clarity, usefulness and accuracy. Articles should be original, reviewed before publication and updated when important information changes. Readers should verify professional advice with qualified experts where appropriate.'}
      </p>

      <h2>{isHausa ? 'Tuntuɓe mu' : 'Get in touch'}</h2>

      <p>
        {isHausa
          ? 'Kana da gyara, tambaya ko shawara? '
          : 'Have a correction, question or suggestion? '}

        <Link to="/contact">
          {isHausa ? 'Tuntuɓi ƙungiyarmu' : 'Contact our team'}
        </Link>.
      </p>
    </main>
  )
}


function Contact({ language = 'English' }) {
  const isHausa = language === 'Hausa'

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  async function submit(e) {
    e.preventDefault()

    setStatus(isHausa ? 'Ana aikawa...' : 'Sending...')

    if (!hasSupabase) {
      setStatus(
        isHausa
          ? 'Ba a haɗa fom ɗin tuntuɓa da Supabase ba tukuna.'
          : 'Contact form is not configured yet. The site owner must connect Supabase to receive messages.'
      )
      return
    }

    const { error } = await supabase
      .from('contact_messages')
      .insert(form)

    setStatus(
      error
        ? (isHausa
            ? 'An kasa aika saƙon. Da fatan za a sake gwadawa.'
            : 'Message could not be sent. Please try again later.')
        : (isHausa
            ? 'Na gode. An aika saƙonka.'
            : 'Thank you. Your message has been sent.')
    )

    if (!error) {
      setForm({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
    }
  }

  return (
    <main className="container page narrow">
      <SEO title={isHausa ? 'Tuntuɓe Mu' : 'Contact'} path="/contact" />

      <div className="eyebrow">
        {isHausa ? 'KA TUNTUƁE MU' : 'SAY HELLO'}
      </div>

      <h1>
        {isHausa
          ? <>Muna son <em>jin ra'ayinka.</em></>
          : <>We'd love to <em>hear from you.</em></>}
      </h1>

      <p className="lead">
        {isHausa
          ? 'Aiko mana da tambaya, gyara ko shawarar haɗin gwiwa.'
          : 'Send a question, correction or collaboration idea.'}
      </p>

      <form className="form-card" onSubmit={submit}>
        <label>
          {isHausa ? 'Sunanka' : 'Your name'}
          <input
            required
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </label>

        <label>
          {isHausa ? 'Adireshin imel' : 'Email address'}
          <input
            type="email"
            required
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
        </label>

        <label>
          {isHausa ? "Maudu'i" : 'Subject'}
          <input
            required
            value={form.subject}
            onChange={e => setForm({ ...form, subject: e.target.value })}
          />
        </label>

        <label>
          {isHausa ? 'Saƙo' : 'Message'}
          <textarea
            required
            rows="6"
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
          />
        </label>

        <button className="btn btn-primary" type="submit">
          <Send size={17} />
          {isHausa ? 'Aika saƙo' : 'Send message'}
        </button>

        {status && (
          <p className="form-status" role="status">
            {status}
          </p>
        )}
      </form>
    </main>
  )
}


function Categories({ language = 'English' }) {
  const isHausa = language === 'Hausa'

  const [articles, setArticles] = useState(starterArticles)

  useEffect(() => {
    getArticles().then(setArticles)
  }, [])

  const cats = [...new Set(articles.map(a => a.category))]

  return (
    <main className="container page">
      <SEO
        title={isHausa ? 'Rukunoni' : 'Categories'}
        path="/categories"
      />

      <div className="eyebrow">
        {isHausa ? 'BINCIKA TA BATU' : 'EXPLORE BY TOPIC'}
      </div>

      <h1>
        {isHausa
          ? <>Nemo abin da <em>kake sha'awa.</em></>
          : <>Find your next <em>interest.</em></>}
      </h1>

      <div className="category-grid">
        {cats.map(c => (
          <Link
            key={c}
            to={`/category/${encodeURIComponent(c)}`}
            className="category-card"
          >
            <span>{c}</span>

            <small>
              {articles.filter(a => a.category === c).length}{' '}
              {isHausa ? 'labarai' : 'articles'}
            </small>

            <ArrowRight />
          </Link>
        ))}
      </div>
    </main>
  )
}


function Category({ language = 'English' }) {
  const isHausa = language === 'Hausa'

  const { name } = useParams()
  const [articles, setArticles] = useState(starterArticles)

  useEffect(() => {
    getArticles().then(setArticles)
  }, [])

  const categoryName = decodeURIComponent(name)

  const found = articles.filter(
    a => a.category === categoryName
  )

  return (
    <main className="container page">
      <SEO title={categoryName} />

      <div className="eyebrow">
        {isHausa ? 'RUKUNI' : 'CATEGORY'}
      </div>

      <h1>{categoryName}</h1>

      <div className="article-grid">
        {found.map(a => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>

      {!found.length && (
        <p>
          {isHausa
            ? 'Babu labarai a wannan rukuni tukuna.'
            : 'No articles in this category yet.'}
        </p>
      )}
    </main>
  )
}


function SearchPage({ language = 'English' }) {
  const isHausa = language === 'Hausa'

  const [params] = useSearchParams()
  const [q, setQ] = useState(params.get('q') || '')
  const [articles, setArticles] = useState(starterArticles)

  useEffect(() => {
    getArticles().then(setArticles)
  }, [])

  const result = articles.filter(a =>
    (a.title + ' ' + a.excerpt + ' ' + a.category)
      .toLowerCase()
      .includes(q.toLowerCase())
  )

  return (
    <main className="container page">
      <SEO title={isHausa ? 'Bincike' : 'Search'} />

      <div className="eyebrow">
        {isHausa ? 'BINCIKA CIKIN ABOKIN ILIMI' : 'SEARCH THE KNOWLEDGE POINT'}
      </div>

      <h1>
        {isHausa
          ? <>Me kake son <em>koya?</em></>
          : <>What would you like to <em>learn?</em></>}
      </h1>

      <div className="search-box large">
        <Search />
        <input
          autoFocus
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder={
            isHausa
              ? 'Nemo batutuwa da labarai...'
              : 'Search topics and articles...'
          }
        />
      </div>

      <div className="article-grid">
        {q && result.map(a => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>

      {q && !result.length && (
        <p>
          {isHausa
            ? 'Ba a sami labarin da ya dace ba tukuna.'
            : 'No matching articles yet.'}
        </p>
      )}
    </main>
  )
}

const legal={privacy:['Privacy Policy',`We respect your privacy. This page explains how Aboyi Knowledge Point may handle information when you visit this website.\n\nInformation you provide: If you contact us, we may collect your name, email address, subject and message so we can respond.\n\nTechnical information: Hosting, security, analytics or advertising services may process technical data such as browser type, device information, approximate location and pages visited, depending on the services enabled.\n\nCookies and advertising: This website may use cookies or similar technologies for site functionality, analytics and, if enabled, advertising. Third-party advertising providers such as Google may use cookies to serve or measure ads subject to their own policies and your settings.\n\nYour choices: You can control cookies through your browser. Contact us to ask about a message you submitted. We will update this policy when our practices change. Replace this general template with details of the services and laws applicable to your operation.`],terms:['Terms of Use',`By using Aboyi Knowledge Point, you agree to use the website lawfully and respectfully.\n\nContent: Articles are provided for general information and learning. We aim for accuracy but do not guarantee that every item is complete, current or suitable for every purpose.\n\nAcceptable use: Do not attempt to disrupt the website, gain unauthorised access, submit harmful material or infringe the rights of others.\n\nIntellectual property: Unless otherwise stated, original site content belongs to its respective rights holder. You may share links; do not republish substantial content without permission.\n\nExternal links: We are not responsible for third-party websites or services.\n\nChanges: We may update these terms as the website develops. Continued use after changes means you accept the updated terms. Obtain legal review and adapt these terms to your business and jurisdiction before launch.`],disclaimer:['Disclaimer',`The information on Aboyi Knowledge Point is published for general educational and informational purposes only. It is not professional, legal, medical, tax or financial advice.\n\nYou are responsible for how you use information from this website. Seek qualified professional advice for decisions that require it.\n\nWe make reasonable efforts to publish useful and accurate content, but we make no warranty that information is complete, error-free or up to date.\n\nSome pages may contain third-party links or advertising. Their presence does not mean we endorse every product, service or claim. We are not responsible for third-party content or practices.\n\nAdapt this disclaimer to reflect your actual content, affiliate relationships and advertising arrangements.`]}

function Legal({ kind, language = 'English' }) {
  const isHausa = language === 'Hausa'
  const [title, body] = legal[kind]

  const hausaTitles = {
    privacy: 'Manufar Sirri',
    terms: 'Sharuɗɗa da Ka\'idoji',
    disclaimer: 'Sanarwar Rashin Daukar Alhaki'
  }

  const hausaIntro = {
    privacy: 'Wannan shafi ya bayyana yadda muke kula da bayanan sirri.',
    terms: 'Waɗannan sharuɗɗa sun bayyana dokokin amfani da wannan shafin yanar gizo.',
    disclaimer: 'Bayanan da ke wannan shafin don ilimi da sanarwa ne kawai.'
  }

  return (
    <main className="container page narrow">
      <SEO
        title={isHausa ? hausaTitles[kind] : title}
        path={`/${kind === 'privacy' ? 'privacy-policy' : kind}`}
      />

      <div className="eyebrow">
        {isHausa ? 'BAYANAN SHAFI' : 'SITE INFORMATION'}
      </div>

      <h1>{isHausa ? hausaTitles[kind] : title}</h1>

      <p className="legal-updated">
        {isHausa ? 'An sake dubawa na ƙarshe: Disamba 2026' : 'Last reviewed: December 2026'}
      </p>

      {isHausa ? (
        <p>{hausaIntro[kind]}</p>
      ) : (
        body.split('\n\n').map((p, i) => (
          <p key={i}>{p}</p>
        ))
      )}
    </main>
  )
}

function Admin(){const [session,setSession]=useState(null);const [articles,setArticles]=useState([]);const [form,setForm]=useState({title:'',slug:'',excerpt:'',content:'',category:'General Knowledge',language:'English',published:false,featured:false});const [editing,setEditing]=useState(null);const [message,setMessage]=useState('');useEffect(()=>{if(!hasSupabase)return;supabase.auth.getSession().then(({data})=>setSession(data.session));const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setSession(s));return()=>subscription.unsubscribe()},[]);async function load(){if(!hasSupabase)return;const {data}=await supabase.from('articles').select('*').order('created_at',{ascending:false});setArticles(data||[])}useEffect(()=>{if(session)load()},[session]);async function login(e){e.preventDefault();const fd=new FormData(e.target);const {error}=await supabase.auth.signInWithPassword({email:fd.get('email'),password:fd.get('password')});setMessage(error?.message||'')}function reset(){setEditing(null);setForm({title:'',slug:'',excerpt:'',content:'',category:'General Knowledge',language:'English',published:false,featured:false})}async function save(e){e.preventDefault();const payload={...form,slug:form.slug||slugify(form.title),updated_at:new Date().toISOString()};const req=editing?supabase.from('articles').update(payload).eq('id',editing):supabase.from('articles').insert(payload);const {error}=await req;setMessage(error?.message||'Article saved.');if(!error){reset();load()}}async function remove(id){if(!confirm('Delete this article permanently?'))return;const {error}=await supabase.from('articles').delete().eq('id',id);setMessage(error?.message||'Article deleted.');load()}if(!hasSupabase)return <main className="container page narrow"><SEO title="Admin"/><h1>Admin dashboard</h1><p>Connect Supabase by filling in your environment variables and running the SQL setup before using the CMS.</p></main>;if(!session)return <main className="container page narrow"><SEO title="Admin login"/><div className="eyebrow">PUBLISHING WORKSPACE</div><h1>Administrator <em>sign in.</em></h1><form className="form-card" onSubmit={login}><label>Email<input name="email" type="email" required/></label><label>Password<input name="password" type="password" required/></label><button className="btn btn-primary"><LogIn size={17}/> Sign in</button>{message&&<p>{message}</p>}</form></main>;return <main className="container page"><SEO title="Admin dashboard"/><div className="admin-head"><div><div className="eyebrow">CONTENT MANAGEMENT</div><h1>Article <em>dashboard.</em></h1></div><button className="btn btn-ghost" onClick={()=>supabase.auth.signOut()}><LogOut size={17}/> Sign out</button></div><div className="admin-grid"><form className="form-card" onSubmit={save}><h2>{editing?'Edit article':'Create article'}</h2><label>Title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value,slug:editing?form.slug:slugify(e.target.value)})}/></label><label>Slug<input value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})}/></label><label>Excerpt<textarea required rows="2" value={form.excerpt} onChange={e=>setForm({...form,excerpt:e.target.value})}/></label><label>Content (use ## for headings)<textarea required rows="10" value={form.content} onChange={e=>setForm({...form,content:e.target.value})}/></label><div className="two-fields"><label>Category<input value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/></label><label>Language<select value={form.language} onChange={e=>setForm({...form,language:e.target.value})}><option>English</option><option>Hausa</option></select></label></div><label className="check"><input type="checkbox" checked={form.published} onChange={e=>setForm({...form,published:e.target.checked})}/> Published</label><label className="check"><input type="checkbox" checked={form.featured} onChange={e=>setForm({...form,featured:e.target.checked})}/> Featured</label><div className="button-row"><button className="btn btn-primary"><Plus size={16}/>{editing?'Update article':'Save article'}</button><button type="button" className="btn btn-ghost" onClick={reset}>Clear</button></div>{message&&<p className="form-status">{message}</p>}</form><div className="admin-list"><h2>All articles ({articles.length})</h2>{articles.map(a=><div className="admin-item" key={a.id}><div><b>{a.title}</b><small>{a.category} · {a.published?'Published':'Draft'}</small></div><button aria-label="Edit" onClick={()=>{setEditing(a.id);setForm({...a})}}><Pencil size={17}/></button><button aria-label="Delete" onClick={()=>remove(a.id)}><Trash2 size={17}/></button></div>)}</div></div></main>}
function NotFound(){return <main className="container page not-found"><SEO title="Page not found"/><div className="error-code">404</div><h1>This page wandered <em>off course.</em></h1><p>We couldn't find the page you were looking for.</p><Link className="btn btn-primary" to="/">Back to home <ArrowRight size={17}/></Link></main>}

export default function App() {
  const [language, setLanguage] = useState(
    () => localStorage.getItem('aboyi-language') || 'English'
  );

  function changeLanguage(value) {
    setLanguage(value);
    localStorage.setItem('aboyi-language', value);
  }

  return (
    <Shell language={language} setLanguage={changeLanguage}>
      <Routes>
        <Route path="/" element={<Home language={language} />} />
        <Route path="/blog" element={<Blog language={language} />} />
        <Route path="/article/:slug" element={<Article language={language} />} />
        <Route path="/categories" element={<Categories language={language} />} />
        <Route path="/category/:name" element={<Category language={language} />} />
        <Route path="/search" element={<SearchPage language={language} />} />
        <Route path="/about" element={<About language={language} />} />
        <Route path="/contact" element={<Contact language={language} />} />
        <Route path="/privacy-policy" element={<Legal kind="privacy" language={language} />} />
        <Route path="/terms" element={<Legal kind="terms" language={language} />} />
        <Route path="/disclaimer" element={<Legal kind="disclaimer" language={language} />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound language={language} />} />
      </Routes>
    </Shell>
  );
}
