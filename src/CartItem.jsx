import { useDispatch, useSelector } from "react-redux";
import {
  decrementQuantity,
  incrementQuantity,
  removeItem
} from "./CartSlice.jsx";

function Navigation({ onNavigate }) {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <nav className="nav-bar">
      <button onClick={() => onNavigate("home")}>Home</button>
      <button onClick={() => onNavigate("plants")}>Plants</button>
      <button className="cart-link" onClick={() => onNavigate("cart")}>
        Cart <span>{cartCount}</span>
      </button>
    </nav>
  );
}

export default function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalAmount = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <main>
      <Navigation onNavigate={onNavigate} />
      <section className="cart-page">
        <div className="page-header">
          <p className="eyebrow">Shopping cart</p>
          <h1>Your selected plants.</h1>
          <p>Total items: {totalItems}</p>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <button onClick={() => onNavigate("plants")}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>Unit price: ${item.price.toFixed(2)}</p>
                    <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="quantity-controls">
                    <button onClick={() => dispatch(decrementQuantity(item.id))}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(incrementQuantity(item.id))}>
                      +
                    </button>
                  </div>
                  <button
                    className="delete-button"
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Delete
                  </button>
                </article>
              ))}
            </div>
            <aside className="cart-summary">
              <h2>Total cart amount: ${totalAmount.toFixed(2)}</h2>
              <button onClick={() => alert("Coming Soon")}>Checkout</button>
              <button onClick={() => onNavigate("plants")}>
                Continue Shopping
              </button>
            </aside>
          </>
        )}
      </section>
    </main>
  );
}
