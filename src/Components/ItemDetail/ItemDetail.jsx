import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import ItemCount from '../ItemCount/ItemCount';
import { Link } from 'react-router-dom';
import './ItemDetail.css';

const ItemDetail = ({ product }) => {
  const [quantityAdded, setQuantityAdded] = useState(0);
  const { addItem } = useCart();

  const handleOnAdd = (quantity) => {
    setQuantityAdded(quantity);
    addItem(product, quantity);
  };

  return (
    <div className="item-detail">
      <div className="item-detail-image">
        <div className="item-detail-image-container">
          <img src={product.image} alt={product.name} />
        </div>
      </div>
      
      <div className="item-detail-info">
        <h2>{product.name}</h2>
        <p className="item-detail-price">${product.price}</p>
        <p className="item-detail-description">{product.description}</p>
        <p className={`item-detail-stock ${product.stock < 5 ? 'low-stock' : ''}`}>
          {product.stock < 5 ? '⚠️ ' : ''}Stock disponible: {product.stock}
        </p>
        
        {quantityAdded === 0 ? (
          <ItemCount 
            initial={1} 
            stock={product.stock} 
            onAdd={handleOnAdd} 
          />
        ) : (
          <div className="added-to-cart">
            <p>
              <span>✅</span>
              Agregado al carrito: {quantityAdded} unidades
            </p>
            <div className="added-to-cart-actions">
              <Link to="/cart" className="go-to-cart">
                Ver Carrito
              </Link>
              <Link to="/" className="continue-shopping">
                Seguir Comprando
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemDetail;