import styles from "../Exercises.module.css";
import { ContextExample } from "./ContextExample";
import { Exercise1Auth } from "./Exercise1Auth";
import { Exercise2PropDrilling } from "./Exercise2PropDrilling";

/*
  INTRODUCCIÓN A CONTEXT

  Problema: un dato (el usuario, el tema, el carrito...) lo necesitan componentes
  que están muy abajo en el árbol. Pasarlo por props a través de componentes que
  NO lo usan se llama "prop drilling".

  Context permite que cualquier componente de dentro lo lea directamente:

    1. Crear      → const ThemeContext = createContext(valorPorDefecto);
    2. Proveer    → <ThemeContext.Provider value={...}> ...hijos... </ThemeContext.Provider>
    3. Consumir   → const theme = useContext(ThemeContext);

  - Cuando cambia el `value` del Provider, se vuelven a pintar los componentes que lo usan.
  - El valor por defecto de createContext solo se usa si NO hay Provider por encima.
*/

const ContextIntro = () => {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Introducción · ¿Qué es Context?</h2>
      <ul className={styles.list}>
        <li>
          Sirve para compartir datos con muchos componentes <strong>sin pasarlos por props</strong>.
        </li>
        <li>
          Tres pasos: <code>createContext</code> → <code>Provider</code> → <code>useContext</code>.
        </li>
        <li>Solo lo leen los componentes que están DENTRO del Provider.</li>
        <li>
          Truco: junta Provider + <code>useState</code> en un componente y crea un custom hook (
          <code>useTheme</code>, <code>useCart</code>...) para leerlo.
        </li>
      </ul>
    </section>
  );
};

export const ContextExercises = () => {
  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>Context</h1>
      <ContextIntro />
      <ContextExample />
      <Exercise1Auth />
      <Exercise2PropDrilling />
    </main>
  );
};
