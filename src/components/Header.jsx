const LINKS = ['Головна', 'Бестіарій', 'Колекція', 'Дослідження'];


function Header() {
  const logo = <span className="logo"> BUGDEX</span>;

  return (
    <header className="header">
      
      {logo}

      <nav className="nav">
        
        {LINKS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </nav>

      <input
        className="search"
        type="search"
        placeholder="Пошук комахи…"
        disabled
      />
    </header>
  );
}

export default Header;