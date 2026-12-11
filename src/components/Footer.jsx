const LINKS = ['Головна', 'Бестіарій', 'Колекція', 'Дослідження'];

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-brand"> BUGDEX · © 2026</p>
      <nav className="footer-nav">
        {LINKS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </nav>
    </footer>
  );
}

export default Footer;