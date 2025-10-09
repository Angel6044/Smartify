import { useState } from 'react';
import './ItemCount.css';

const ItemCount = ({ initial = 1, stock = 0, onAdd }) => {
  const [quantity, setQuantity] = useState(initial);

  const increment = () => {
    if (quantity < stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAdd = () => {
    if (quantity > 0 && quantity <= stock) {
      onAdd(quantity);
    }
  };

  return (
    <div className="item-count">
      <div className="count-controls">
        <button 
          className="count-btn" 
          onClick={decrement}
          disabled={quantity <= 1}
        >
          -
        </button>
        
        <span className="count-display">{quantity}</span>
        
        <button 
          className="count-btn" 
          onClick={increment}
          disabled={quantity >= stock}
        >
          +
        </button>
      </div>
      
      <button 
        className="add-to-cart-btn"
        onClick={handleAdd}
        disabled={stock === 0}
      >
        Agregar al Carrito
      </button>
      
      <p className={`stock-message ${stock < 5 ? 'low-stock' : ''}`}>
        {stock === 0 ? 'Sin stock' : `Stock: ${stock} unidades`}
      </p>
    </div>
  );
};

export default ItemCount;