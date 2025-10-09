import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";
import { Link } from "react-router-dom";
import './Cart.css'; 

const Cart = () => {
  const { cartState, clearCart } = useCart();

  const handleClearCart = () => {
    if (window.confirm("¿Estás seguro de que quieres vaciar el carrito?")) {
      clearCart();
    }
  };

  if (cartState.items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>🛒 Tu carrito está vacío</h2>
        <p>¡Descubre nuestros productos increíbles!</p>
        <Link to="/" className="continue-shopping-btn">
          Continuar Comprando
        </Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>Tu Carrito de Compras</h2>
        <button onClick={handleClearCart} className="clear-cart-btn">
          Vaciar Carrito
        </button>
      </div>

      <div className="cart-items">
        {cartState.items.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <h3>Total: ${cartState.total.toFixed(2)}</h3>
        </div>
        
        <div className="cart-actions">
          <Link to="/" className="continue-shopping-btn">
            Seguir Comprando
          </Link>
          <Link to="/checkout" className="checkout-btn">
            Finalizar Compra
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;