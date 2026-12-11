
import { Link } from 'react-router-dom'

export default function Footer({ language = 'English' }) {
  const isHausa = language === 'Hausa'

  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div>
          <Link to="/" className="footer-brand">
            ABOYI KNOWLEDGE POINT
          </Link>

          <p>
            {isHausa
              ? 'Ilimi mai amfani, dabaru masu kyau da kayan koyo ga masu son sani.'
              : 'Useful knowledge, practical ideas and learning resources for curious minds.'}
          </p>
        </div>

        <div>
          <h4>{isHausa ? 'Bincika' : 'Explore'}</h4>
          <Link to="/blog">
            {isHausa ? 'Sabbin labarai' : 'Latest articles'}
          </Link>
          <Link to="/categories">
            {isHausa ? 'Rukunoni' : 'Categories'}
          </Link>
          <Link to="/about">
            {isHausa ? 'Game da mu' : 'About us'}
          </Link>
        </div>

        <div>
          <h4>{isHausa ? 'Bayanai' : 'Information'}</h4>
          <Link to="/contact">
            {isHausa ? 'Tuntuɓe mu' : 'Contact'}
          </Link>
          <Link to="/privacy-policy">
            {isHausa ? 'Manufar sirri' : 'Privacy policy'}
          </Link>
          <Link to="/terms">
            {isHausa ? 'Sharuɗɗa' : 'Terms'}
          </Link>
          <Link to="/disclaimer">
            {isHausa ? 'Sanarwar rashin ɗaukar alhaki' : 'Disclaimer'}
          </Link>
        </div>

      </div>

      <div className="container copyright">
        © {new Date().getFullYear()} Aboyi Knowledge Point.
        {isHausa ? ' An kiyaye dukkan haƙƙoƙi.' : ' All rights reserved.'}
      </div>
    </footer>
  )
}
