import { NavLink, Link } from 'react-router-dom';
import SearchInput from './SearchInput';
import { useInsects } from '../context/InsectsContext';

function Header() {
  const { searchQuery, setSearchQuery } = useInsects();

  return (
    <header className="header">
      <Link className="logo" to="/" onClick={() => setSearchQuery('')}>
        BUGDEX
      </Link>

      <nav className="nav">
        <NavLink to="/" end>Головна</NavLink>
        <NavLink to="/bestiary">Бестіарій</NavLink>
        <NavLink to="/collection">Колекція</NavLink>
        <NavLink to="/research">Дослідження</NavLink>
      </nav>

      <SearchInput
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Пошук комахи…"
      />
    </header>
  );
}

export default Header;