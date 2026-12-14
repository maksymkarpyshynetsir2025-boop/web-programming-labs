
import { NavLink, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import SearchInput from './SearchInput';
import { useInsects } from '../context/InsectsContext';

function Header() {
  const { searchQuery, setSearchQuery } = useInsects();
  const cart = useSelector((state) => state.cart);

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="header">
      <Link className="logo" to="/" onClick={() => setSearchQuery('')}>
        BUGDEX
      </Link>

      <nav className="nav">
        <NavLink to="/" end>Головна</NavLink>
        <NavLink to="/bestiary">Бестіарій</NavLink>
        <NavLink to="/cart" className="cart-link">
          Кошик ({cartCount})
        </NavLink>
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
