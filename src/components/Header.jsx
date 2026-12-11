
import { Link, NavLink } from 'react-router-dom'
import { BookOpen, Menu, Search, X } from 'lucide-react'
import { useState } from 'react'

export default function Header({ language, setLanguage }) {
  const [open, setOpen] = useState(false)
  const isHausa = language === 'Hausa'

  const links = isHausa
    ? [
        ['Gida', '/'],
        ['Labarai', '/blog'],
        ['Rukuni', '/categories'],
        ['Game da Mu', '/about'],
        ['Tuntuɓe Mu', '/contact']
      ]
    : [
        ['Home', '/'],
        ['Blog', '/blog'],
        ['Categories', '/categories'],
        ['About', '/about'],
        ['Contact', '/contact']
      ]

  return (
    <header className="site-header">
      <div className="container nav-wrap">

        <Link to="/" className="brand">
          <span className="brand-icon">
            <BookOpen size={22} />
          </span>

          <span>
            ABOYI <b>KNOWLEDGE POINT</b>
            <small>
              {isHausa
                ? 'Ilimi don kyakkyawar gobe'
                : 'Knowledge for a better tomorrow'}
            </small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}

          <Link
            className="search-nav"
            to="/search"
            aria-label={isHausa ? 'Bincika' : 'Search'}
            onClick={() => setOpen(false)}
          >
            <Search size={18} />
          </Link>

          <button
            className="language-btn"
            onClick={() => {
              setLanguage(isHausa ? 'English' : 'Hausa')
              setOpen(false)
            }}
          >
            {isHausa ? 'EN' : 'HA'}
          </button>
        </nav>

      </div>
    </header>
  )
}
