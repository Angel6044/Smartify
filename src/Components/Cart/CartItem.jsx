import { useCart } from "../../context/CartContext";
import './CartItem.css'; 

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  const handleIncrement = () => {
    if (item.quantity < item.stock) {
      updateQuantity(item.id, item.quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeItem(item.id);
  };

  const subtotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>
      
      <div className="cart-item-details">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-price">Precio unitario: ${item.price}</p>
        
        <div className="cart-item-quantity">
          <button 
            onClick={handleDecrement}
            disabled={item.quantity <= 1}
            className="quantity-btn"
          >
            -
          </button>
          
          <span className="quantity-display">{item.quantity}</span>
          
          <button 
            onClick={handleIncrement}
            disabled={item.quantity >= item.stock}
            className="quantity-btn"
          >
            +
          </button>
        </div>
        
        <p className="cart-item-subtotal">
          Subtotal: ${subtotal.toFixed(2)}
        </p>
        
        <button 
          onClick={handleRemove}
          className="remove-btn"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default CartItem;