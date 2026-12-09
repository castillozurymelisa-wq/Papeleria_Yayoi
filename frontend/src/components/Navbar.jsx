function Navbar() {
  const links = [
    { href: "#inicio", label: "Inicio" },
    { href: "#nosotros", label: "Sobre nosotros" },
    { href: "#mision-vision", label: "Misión" },
    { href: "#productos", label: "Productos" },
    { href: "#clientes", label: "Clientes" },
    { href: "#galeria", label: "Galería" },
  ];

  return (
    <nav className="navbar" aria-label="Navegación principal">
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export default Navbar;