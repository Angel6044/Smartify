import './NavBar.css';
import CartWidget from '../CartWidget/CartWidget';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="brand">
        <Link to="/">
          <h1>SMARTIFY</h1>
        </Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/category/Gaming y Entretenimiento">Gaming</Link></li>
        <li><Link to="/category/Computación y Oficina">Computación</Link></li>
        <li><Link to="/category/Auto y Movilidad">Auto</Link></li>
      </ul>
      <CartWidget />
    </nav>
  );
};

export default NavBar;