import { useState } from "react";
import styles from "../Exercises.module.css";

/*
  EJERCICIO 1 — Crea un AuthContext (usuario con sesión iniciada)

  Tres componentes necesitan saber quién ha iniciado sesión:
    - Navbar:      "👤 Ana" + botón "Salir"   (o "👤 Invitado" si no hay nadie)
    - LoginForm:   input + botón "Entrar"     (solo se ve si NO hay usuario)
    - Welcome:     "¡Hola, Ana! Tienes 3 mensajes nuevos" (solo si hay usuario)

  Ahora mismo cada uno tiene `const user = null` a fuego y los botones no hacen nada.

  Enunciado:
  1. Crea un AuthContext con createContext.
  2. Crea un componente AuthProvider que:
       - guarde `user` con useState (null al principio)
       - tenga login(name) → setUser({ name })  y  logout() → setUser(null)
       - pase { user, login, logout } en el value del Provider
  3. Crea un custom hook useAuth() que devuelva useContext(AuthContext).
  4. Envuelve el contenido de Exercise1Auth con <AuthProvider>.
  5. En cada componente cambia el `const user = null` por useAuth() y conecta los botones.

  Pistas:
  - Mira ContextExample.jsx: es el mismo patrón con otro dato.
  - LoginForm puede seguir teniendo su propio useState para el input:
    no todo tiene que ir al contexto, solo lo que se COMPARTE.

  Reto extra:
  - Si alguien usa useAuth() fuera del Provider, lanza un error con un mensaje claro:
      if (!context) throw new Error("useAuth tiene que usarse dentro de <AuthProvider>");
*/

// TODO 1: const AuthContext = ...

// TODO 2: const AuthProvider = ({ children }) => { ... }

// TODO 3: const useAuth = () => ...

const Navbar = () => {
  const user = null; // TODO 5: const { user, logout } = useAuth();

  return (
    <div className={styles.row} style={{ justifyContent: "space-between" }}>
      <strong>Mi app</strong>
      <span>
        👤 {user ? user.name : "Invitado"}{" "}
        {user && (
          <button className={styles.buttonSecondary} onClick={() => {}}>
            Salir
          </button>
        )}
      </span>
    </div>
  );
};

const LoginForm = () => {
  const user = null; // TODO 5: const { user, login } = useAuth();
  const [name, setName] = useState("");

  if (user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    // TODO 5: login(name)
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.row}>
      <input
        className={styles.input}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tu nombre"
      />
      <button className={styles.button}>Entrar</button>
    </form>
  );
};

const Welcome = () => {
  const user = null; // TODO 5: const { user } = useAuth();

  if (!user) return <p>Inicia sesión para ver tus mensajes.</p>;

  return <p>¡Hola, {user.name}! Tienes 3 mensajes nuevos.</p>;
};

export const Exercise1Auth = () => {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Ejercicio 1 · AuthContext</h2>
      {/* TODO 4: envuelve esto con <AuthProvider> */}
      <Navbar />
      <LoginForm />
      <Welcome />
    </section>
  );
};
