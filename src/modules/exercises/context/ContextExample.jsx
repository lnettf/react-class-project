import { createContext, useContext, useState } from "react";
import styles from "../Exercises.module.css";

/*
  EJEMPLO (ya resuelto) — Tema claro / oscuro con Context

  Árbol de componentes:
    ThemeProvider              ← guarda el estado y lo PROVEE
    └── Page                   ← no sabe nada del tema (no recibe props)
        ├── Toolbar
        │   └── ThemeButton    ← LEE el tema y lo cambia
        └── Content            ← LEE el tema para pintarse

  Fíjate en que Page y Toolbar no reciben ninguna prop: el tema "salta" directamente
  del Provider a quien lo necesita.
*/

// 1. CREAR el contexto (el valor por defecto se usa solo si no hay Provider)
const ThemeContext = createContext(null);

// 2. PROVEER: un componente que tiene el estado y envuelve a los hijos
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

// 3. CONSUMIR: un custom hook para no repetir useContext(ThemeContext) en cada componente
const useTheme = () => useContext(ThemeContext);

const ThemeButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className={styles.button} onClick={toggleTheme}>
      {theme === "light" ? "🌙 Modo oscuro" : "☀️ Modo claro"}
    </button>
  );
};

const Content = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      style={{
        padding: 16,
        borderRadius: 8,
        background: isDark ? "#1f2937" : "#f3f4f6",
        color: isDark ? "white" : "black",
      }}
    >
      Tema actual: <strong>{theme}</strong>
    </div>
  );
};

// Componentes "intermedios": NO reciben ni pasan el tema
const Toolbar = () => (
  <div className={styles.row}>
    <ThemeButton />
  </div>
);

const Page = () => (
  <>
    <Toolbar />
    <Content />
  </>
);

export const ContextExample = () => {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Ejemplo · ThemeContext</h2>
      <ThemeProvider>
        <Page />
      </ThemeProvider>
    </section>
  );
};
