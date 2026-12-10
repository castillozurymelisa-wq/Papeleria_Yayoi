function Navbar() {
  const links = [
    { href: "#inicio", label: "Inicio" },
    { href: "#nosotros", label: "Sobre nosotros" },
    { href: "#mision-vision", label: "Misión" },
    { href: "#productos", label: "Productos" },
    { href: "#clientes", label: "Clientes" },
    { href: "#galeria", label: "Galería" },
    { href: "#testimonios", label: "Testimonios" },
    { href: "#formulario", label: "Formulario" },
    { href: "#redes", label: "Redes sociales" },
    { href: "#privacidad", label: "Privacidad" },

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