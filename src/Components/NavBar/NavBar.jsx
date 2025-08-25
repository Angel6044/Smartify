import './NavBar.css'; 
import CartWidget from '../CartWidget/CartWidget'; // Importa el componente CartWidget

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="brand">
        <h1>SMARTIFY</h1> {/* Nombre de tu tienda */}
      </div>
      <ul className="nav-links">
        <li><a href="#home">Inicio</a></li>
        <li><a href="#category1">Categoría 1</a></li>
        <li><a href="#category2">Categoría 2</a></li>
      </ul>
      <CartWidget /> {/* Renderiza el componente CartWidget */}
    </nav>
  );
};

export default NavBar;