import { createContext, useContext, useReducer } from "react";
// import type { ReactNode } from "react";  ← lo vas a necesitar
import styles from "../Exercises.module.css";

/*
  EJERCICIO 5 — TS en React: Context + useReducer tipados

  Es el carrito de la clase de Context, pero ahora con useReducer y TypeScript.
  Funciona en la página, pero da errores de tipos: arréglalos todos
  (npm run typecheck → 0 errores en este fichero).

  Recordatorio:
    type Action = { type: "add"; product: Product } | { type: "remove"; id: number };
    const reducer = (state: State, action: Action): State => { switch (action.type) ... }

    const Ctx = createContext<CtxValue | null>(null);
    const useCtx = () => {
      const ctx = useContext(Ctx);
      if (!ctx) throw new Error("useCtx must be used within a <Provider>");
      return ctx;                     ← aquí ctx ya NO es null: TS lo sabe por el if
    };

  Enunciado:
  1. Crea los tipos: Product (id, name, price), CartItem (Product + quantity),
     CartState (items: CartItem[]).
  2. Crea `type CartAction` como unión discriminada con 3 acciones:
       { type: "add"; product: Product } | { type: "remove"; id: number } | { type: "clear" }
     y tipa el reducer: (state: CartState, action: CartAction): CartState.
  3. Añade un `default` con `never` al switch del reducer (como en el ejercicio 2).
  4. Crea `type CartContextValue` con items, total, addToCart, removeFromCart y clearCart,
     y úsalo en createContext<...>(null).
  5. Arregla useCart para que lance un error si no hay Provider
     (y así quitas el `| null` en todos los componentes).
  6. Tipa las props de CartProvider (children) y de ProductItem (product).

  Pistas:
  - CartItem se puede escribir sin repetir campos: type CartItem = Product & { quantity: number }
  - Prueba a hacer dispatch({ type: "add" }) sin product: ¿se queja TS?
  - Prueba a escribir dispatch({ type: "remvoe", id: 1 }). ¿Y ahora?

  Reto extra:
  - Añade la acción { type: "setQuantity"; id: number; quantity: number }
    y unos botones − / + en el resumen.
*/

const PRODUCTS = [
  { id: 1, name: "Camiseta", price: 15 },
  { id: 2, name: "Pantalón", price: 35 },
  { id: 3, name: "Zapatillas", price: 60 },
];

// TODO 1: type Product, type CartItem, type CartState

// TODO 2: type CartAction

const cartReducer = (state, action) => {
  switch (action.type) {
    case "add": {
      const existing = state.items.find((item) => item.id === action.product.id);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        };
      }
      return { items: [...state.items, { ...action.product, quantity: 1 }] };
    }
    case "remove":
      return { items: state.items.filter((item) => item.id !== action.id) };
    case "clear":
      return { items: [] };
    // TODO 3: default con never
  }
};

// TODO 4: type CartContextValue
const CartContext = createContext(null);

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const total = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const value = {
    items: state.items,
    total,
    addToCart: (product) => dispatch({ type: "add", product }),
    removeFromCart: (id) => dispatch({ type: "remove", id }),
    clearCart: () => dispatch({ type: "clear" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// TODO 5
const useCart = () => useContext(CartContext);

const ProductItem = ({ product }) => {
  const { addToCart } = useCart();
  return (
    <li className={styles.row}>
      {product.name} · {product.price} €
      <button className={styles.button} onClick={() => addToCart(product)}>
        Añadir
      </button>
    </li>
  );
};

const CartSummary = () => {
  const { items, total, removeFromCart, clearCart } = useCart();

  if (items.length === 0) return <p>🛒 El carrito está vacío.</p>;

  return (
    <div>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.row}>
            {item.name} × {item.quantity}
            <button className={styles.buttonSecondary} onClick={() => removeFromCart(item.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.row}>
        <strong>Total: {total} €</strong>
        <button className={styles.buttonSecondary} onClick={clearCart}>
          Vaciar carrito
        </button>
      </div>
    </div>
  );
};

export const Exercise5CartContext = () => {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Ejercicio 5 · Context + useReducer tipados</h2>
      <CartProvider>
        <ul className={styles.list}>
          {PRODUCTS.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </ul>
        <CartSummary />
      </CartProvider>
    </section>
  );
};

// ───────── Comprobaciones: NO las toques ─────────
const _checks = (state: CartState) => {
  cartReducer(state, { type: "remove", id: 1 });

  // @ts-expect-error — "add" necesita un product
  cartReducer(state, { type: "add" });

  // @ts-expect-error — "remvoe" no es una acción
  cartReducer(state, { type: "remvoe", id: 1 });
};
