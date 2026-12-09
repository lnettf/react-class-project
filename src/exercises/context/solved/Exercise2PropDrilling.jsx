import { createContext, useContext, useState } from "react";
import styles from "../../Exercises.module.css";

// SOLUCIÓN · Ejercicio 2 — Del prop drilling a CartContext (incluye el reto extra)

const PRODUCTS = [
  { id: 1, name: "Camiseta", price: 15 },
  { id: 2, name: "Pantalón", price: 35 },
  { id: 3, name: "Zapatillas", price: 60 },
  { id: 4, name: "Gorra", price: 12 },
];

// 1. Crear
const CartContext = createContext(null);

// 2. Proveer: TODO el estado y la lógica del carrito viven aquí
const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  // Valores calculados: se derivan de `cart`, no hace falta otro useState
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, total, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// 3. Consumir
const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a <CartProvider>");
  return context;
};

const CartBadge = () => {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return <span className={styles.button}>🛒 {cartCount}</span>;
};

// Header, Shop y ProductGrid ya NO reciben props del carrito
const Header = () => {
  return (
    <div className={styles.row} style={{ justifyContent: "space-between", alignItems: "center" }}>
      <strong>Tienda de ropa</strong>
      <CartBadge />
    </div>
  );
};

const ProductItem = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <li className={styles.row} style={{ alignItems: "center" }}>
      {product.name} — {product.price} €
      <button className={styles.buttonSecondary} onClick={() => addToCart(product)}>
        Añadir
      </button>
    </li>
  );
};

const ProductGrid = () => {
  return (
    <ul className={styles.list}>
      {PRODUCTS.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </ul>
  );
};

const CartSummary = () => {
  const { cart, total, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) return <p>El carrito está vacío.</p>;

  return (
    <div>
      <h3>Carrito</h3>
      <ul className={styles.list}>
        {cart.map((item) => (
          <li key={item.id} className={styles.row} style={{ alignItems: "center" }}>
            {item.name} × {item.quantity}
            <button className={styles.buttonSecondary} onClick={() => removeFromCart(item.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
      <p>
        <strong>Total: {total} €</strong>
      </p>
      <button className={styles.buttonSecondary} onClick={clearCart}>
        Vaciar carrito
      </button>
    </div>
  );
};

const Shop = () => {
  return (
    <>
      <ProductGrid />
      <CartSummary />
    </>
  );
};

export const Exercise2PropDrilling = () => {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Ejercicio 2 · Del prop drilling a CartContext</h2>
      <CartProvider>
        <Header />
        <Shop />
      </CartProvider>
    </section>
  );
};
