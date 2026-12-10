const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'AI Assistant', href: '#assistant' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  return (
    <nav className="site-navbar" aria-label="Main navigation">
      <a className="brand-mark" href="#home" aria-label="Salahuddin Muhammad home">
        SM
      </a>

      <div className="nav-group">
        {navItems.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
