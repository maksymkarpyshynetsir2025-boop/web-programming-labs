import { Link, NavLink } from 'react-router-dom';
import SearchInput from './SearchInput';


const LINKS = [
  { label: 'Головна', to: '/' },
  { label: 'Бестіарій', to: '/bestiary' },
  { label: 'Колекція' },
  { label: 'Дослідження' },
];

function Header() {
  return (
    <header className="header">
      <Link className="logo" to="/"> BUGDEX</Link>

      <nav className="nav">
        {LINKS.map((link) =>
          link.to ? (
            <NavLink key={link.label} to={link.to} end>
              {link.label}
            </NavLink>
          ) : (
            <span key={link.label}>{link.label}</span>
          )
        )}
      </nav>

      <SearchInput />
    </header>
  );
}

export default Header;