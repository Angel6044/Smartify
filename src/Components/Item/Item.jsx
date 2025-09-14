import './Item.css';
import { Link } from 'react-router-dom';

const Item = ({ product }) => {
  return (
    <div className="item-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">${product.price}</p>
      <Link to={`/item/${product.id}`}>
        <button className="details-btn">Ver detalles</button>
      </Link>
    </div>
  );
};

export default Item;