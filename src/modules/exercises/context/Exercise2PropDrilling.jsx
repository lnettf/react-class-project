import { useState } from "react";
import styles from "../Exercises.module.css";

/*
  EJERCICIO 2 — Del prop drilling a Context: el carrito

  Este carrito YA FUNCIONA, pero el estado vive arriba del todo y baja por props
  a través de componentes que NO lo usan, solo lo pasan:

    Exercise2PropDrilling        ← cart, addToCart, removeFromCart (useState)
    ├── Header                   ← recibe cartCount solo para pasarlo   😩
    │   └── CartBadge            ← usa cartCount
    └── Shop                     ← recibe las 3 props solo para pasarlas 😩
        ├── ProductGrid          ← recibe addToCart solo para pasarlo    😩
        │   └── ProductItem      ← usa addToCart
        └── CartSummary          ← usa cart y removeFromCart

  Enunciado:
  1. Crea un CartContext y un CartProvider que tenga el useState del carrito,
     addToCart y removeFromCart (muévelos desde Exercise2PropDrilling).
  2. Crea un custom hook useCart().
  3. Envuelve el contenido con <CartProvider>.
  4. CartBadge, ProductItem y CartSummary leen lo que necesitan con useCart().
  5. Quita TODAS las props del carrito de Header, Shop y ProductGrid.
     Al terminar, Exercise2PropDrilling no debería tener ningún useState.

  Pistas:
  - Es el mismo patrón que el ejercicio 1, con más funciones en el value.
  - El número del badge se puede calcular dentro de CartBadge a partir de `cart`
    (no hace falta guardarlo en el contexto).
  - ProductItem sigue recibiendo `product` por props: eso NO es prop drilling,
    es el dato de ese componente.

  Reto extra:
  - Añade al contexto una función clearCart() y un botón "Vaciar carrito" en CartSummary.
  - Calcula el total en el Provider y pásalo en el value.
*/

const PRODUCTS = [
  { id: 1, name: "Camiseta", price: 15 },
  { id: 2, name: "Pantalón", price: 35 },
  { id: 3, name: "Zapatillas", price: 60 },
  { id: 4, name: "Gorra", price: 12 },
];

const CartBadge = ({ cartCount }) => {
  return <span className={styles.button}>🛒 {cartCount}</span>;
};

const Header = ({ cartCount }) => {
  // Header no usa cartCount: solo lo pasa
  return (
    <div className={styles.row} style={{ justifyContent: "space-between", alignItems: "center" }}>
      <strong>Tienda de ropa</strong>
      <CartBadge cartCount={cartCount} />
    </div>
  );
};

const ProductItem = ({ product, addToCart }) => {
  return (
    <li className={styles.row} style={{ alignItems: "center" }}>
      {product.name} — {product.price} €
      <button className={styles.buttonSecondary} onClick={() => addToCart(product)}>
        Añadir
      </button>
    </li>
  );
};

const ProductGrid = ({ addToCart }) => {
  // ProductGrid no usa addToCart: solo lo pasa
  return (
    <ul className={styles.list}>
      {PRODUCTS.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
    </ul>
  );
};

const CartSummary = ({ cart, removeFromCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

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
    </div>
  );
};

const Shop = ({ cart, addToCart, removeFromCart }) => {
  // Shop no usa nada del carrito: solo lo reparte
  return (
    <>
      <ProductGrid addToCart={addToCart} />
      <CartSummary cart={cart} removeFromCart={removeFromCart} />
    </>
  );
};

export const Exercise2PropDrilling = () => {
  // TODO 1: mueve este estado y estas funciones a un CartProvider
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

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Ejercicio 2 · Del prop drilling a CartContext</h2>
      <Header cartCount={cartCount} />
      <Shop cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />
    </section>
  );
};
