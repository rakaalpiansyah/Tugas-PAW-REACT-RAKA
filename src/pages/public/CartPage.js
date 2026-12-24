import React from 'react';
import { useCart } from '../../context/CartContext';
import Navbar from '../../components/common/Navbar';
import './PublicStyles.css';

const CartPage = () => {
  const { cartItems, addToCart, decreaseQuantity, removeFromCart } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />
      <div className="public-container">
        <header className="public-header">
          <h1>Your Shopping Cart</h1>
        </header>

        {cartItems.length === 0 ? (
          <p style={{ textAlign: 'center' }}>Keranjang Anda masih kosong.</p>
        ) : (
          <div className="cart-content">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <span className="cart-item-name">{item.name}</span>
                <div className="cart-item-quantity">
                  <button
                    aria-label={`Kurangi ${item.name}`}
                    disabled={item.quantity === 1}
                    onClick={() => decreaseQuantity(item.id)}
                  >−</button>
                  <span>{item.quantity}</span>
                  <button aria-label={`Tambah ${item.name}`} onClick={() => addToCart(item)}>
                    +
                  </button>
                </div>
                <span className="cart-item-price">
                  Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                </span>
                <button
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Hapus ${item.name}`}
                  className="btn-remove"
                >
                  Hapus
                </button>
              </div>
            ))}
            <div className="cart-total">
              <h3 aria-live="polite">Total: Rp {totalPrice.toLocaleString('id-ID')}</h3>
              <button className="btn-checkout">Checkout</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartPage;