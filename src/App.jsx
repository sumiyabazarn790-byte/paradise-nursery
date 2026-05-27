import { useState } from "react";
import AboutUs from "./AboutUs.jsx";
import ProductList from "./ProductList.jsx";
import CartItem from "./CartItem.jsx";

export default function App() {
  const [page, setPage] = useState("home");

  if (page === "plants") {
    return <ProductList onNavigate={setPage} />;
  }

  if (page === "cart") {
    return <CartItem onNavigate={setPage} />;
  }

  return (
    <main className="landing-page">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Indoor plant shop</p>
          <h1>Paradise Nursery</h1>
          <p>
            Bring home hand-picked houseplants that make every room feel fresh,
            grounded, and alive.
          </p>
          <button className="primary-button" onClick={() => setPage("plants")}>
            Get Started
          </button>
        </div>
      </section>
      <AboutUs />
    </main>
  );
}
