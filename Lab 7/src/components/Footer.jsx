import { Link } from 'react-router-dom';

const LINKS = [
  { label: 'Головна', to: '/' },
  { label: 'Бестіарій', to: '/bestiary' },
  { label: 'Колекція' },
  { label: 'Дослідження' },
];

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-brand"> BUGDEX · © 2026</p>
      <nav className="footer-nav">
        {LINKS.map((link) =>
          link.to ? (
            <Link key={link.label} to={link.to}>{link.label}</Link>
          ) : (
            <span key={link.label}>{link.label}</span>
          )
        )}
      </nav>
    </footer>
  );
}

export default Footer;