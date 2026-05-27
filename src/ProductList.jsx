import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice.jsx";

const plants = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Tropical",
    price: 32,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Peace Lily",
    category: "Tropical",
    price: 24,
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Snake Plant",
    category: "Low Maintenance",
    price: 28,
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b7a?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    name: "ZZ Plant",
    category: "Low Maintenance",
    price: 30,
    image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    name: "Aloe Vera",
    category: "Succulents",
    price: 18,
    image: "https://images.unsplash.com/photo-1509423350716-97f2360af51e?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    name: "Jade Plant",
    category: "Succulents",
    price: 20,
    image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=500&q=80"
  }
];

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

export default function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const categories = [...new Set(plants.map((plant) => plant.category))];

  const isAdded = (id) => cartItems.some((item) => item.id === id);

  return (
    <main>
      <Navigation onNavigate={onNavigate} />
      <section className="page-header">
        <p className="eyebrow">Shop plants</p>
        <h1>Choose your next houseplant.</h1>
      </section>
      {categories.map((category) => (
        <section className="product-section" key={category}>
          <h2>{category}</h2>
          <div className="product-grid">
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => (
                <article className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />
                  <div className="product-info">
                    <h3>{plant.name}</h3>
                    <p>${plant.price.toFixed(2)}</p>
                    <button
                      disabled={isAdded(plant.id)}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {isAdded(plant.id) ? "Added" : "Add to Cart"}
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
