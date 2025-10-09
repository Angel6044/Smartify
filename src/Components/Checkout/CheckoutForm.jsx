import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../../services/firebase/orders';
import './Checkout.css'; 

const CheckoutForm = () => {
  const { cartState, clearCart, getTotalItems } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [orderInfo, setOrderInfo] = useState(null);
  const [error, setError] = useState(null);

  // Guardar los datos del carrito antes de limpiarlo
  const [orderDetails, setOrderDetails] = useState({
    items: [],
    total: 0,
    totalItems: 0
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validaciones básicas
    if (cartState.items.length === 0) {
      setError('El carrito está vacío');
      setLoading(false);
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      setError('Por favor completa todos los campos obligatorios');
      setLoading(false);
      return;
    }

    try {
      // Guardar los detalles de la orden ANTES de limpiar el carrito
      const currentOrderDetails = {
        items: [...cartState.items],
        total: cartState.total,
        totalItems: getTotalItems()
      };

      const orderData = {
        buyer: formData,
        items: currentOrderDetails.items,
        total: currentOrderDetails.total,
        totalItems: currentOrderDetails.totalItems,
        date: new Date().toISOString(),
        status: 'confirmed'
      };
      
      const orderId = await createOrder(orderData);
      
      // Guardar la información para mostrar en la confirmación
      setOrderInfo({
        id: orderId,
        ...currentOrderDetails
      });
      
      // Limpiar el carrito SOLO después de guardar la info
      clearCart();
      
    } catch (err) {
      setError('Error al procesar la orden. Por favor intenta nuevamente.');
      console.error('Error creating order:', err);
    } finally {
      setLoading(false);
    }
  };

  if (orderInfo) {
    return (
      <div className="checkout-success">
        <div className="success-message">
          <h2>🎉 ¡Compra Exitosa!</h2>
          <p>Gracias por tu compra, <strong>{formData.name}</strong>!</p>
          
          <div className="order-details">
            <h3>Detalles de tu orden:</h3>
            <p><strong>Número de orden:</strong> {orderInfo.id}</p>
            <p><strong>Total:</strong> ${orderInfo.total.toFixed(2)}</p>
            <p><strong>Productos:</strong> {orderInfo.totalItems}</p>
            
            <div className="order-items">
              <h4>Productos comprados:</h4>
              {orderInfo.items.map(item => (
                <div key={item.id} className="order-item">
                  <span>{item.name}</span>
                  <span>Cantidad: {item.quantity}</span>
                  <span>Subtotal: ${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
          
          <p>Te hemos enviado un correo de confirmación a <strong>{formData.email}</strong></p>
          <button 
            onClick={() => navigate('/')}
            className="back-to-home-btn"
          >
            Volver a la Tienda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h2>Finalizar Compra</h2>
      
      <div className="checkout-content">
        <div className="order-summary">
          <h3>Resumen de tu Pedido</h3>
          {cartState.items.map(item => (
            <div key={item.id} className="checkout-item">
              <div className="item-info">
                <span className="item-name">{item.name}</span>
                <span className="item-quantity">{item.quantity} x ${item.price}</span>
              </div>
              <span className="item-subtotal">${(item.quantity * item.price).toFixed(2)}</span>
            </div>
          ))}
          <div className="checkout-total">
            <strong>Total: ${cartState.total.toFixed(2)}</strong>
            <br />
            <small>Productos: {getTotalItems()}</small>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="checkout-form">
          <h3>Información de Contacto</h3>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="name">Nombre completo *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Teléfono *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Dirección</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="city">Ciudad</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="zipCode">Código Postal</label>
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleInputChange}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading || cartState.items.length === 0}
            className="submit-order-btn"
          >
            {loading ? 'Procesando...' : `Confirmar Compra - $${cartState.total.toFixed(2)}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutForm;