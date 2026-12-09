import { createContext, useContext, useState } from "react";
import styles from "../../Exercises.module.css";

// SOLUCIÓN · Ejercicio 1 — AuthContext (incluye el reto extra)

// 1. Crear
const AuthContext = createContext(null);

// 2. Proveer
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (name) => setUser({ name });
  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};

// 3. Consumir (con el reto: error claro si falta el Provider)
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an <AuthProvider>");
  return context;
};

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className={styles.row} style={{ justifyContent: "space-between" }}>
      <strong>Mi app</strong>
      <span>
        👤 {user ? user.name : "Invitado"}{" "}
        {user && (
          <button className={styles.buttonSecondary} onClick={logout}>
            Salir
          </button>
        )}
      </span>
    </div>
  );
};

const LoginForm = () => {
  const { user, login } = useAuth();
  // El texto del input NO se comparte: se queda como estado local
  const [name, setName] = useState("");

  if (user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    login(name.trim());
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
  const { user } = useAuth();

  if (!user) return <p>Inicia sesión para ver tus mensajes.</p>;

  return <p>¡Hola, {user.name}! Tienes 3 mensajes nuevos.</p>;
};

export const Exercise1Auth = () => {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Ejercicio 1 · AuthContext</h2>
      <AuthProvider>
        <Navbar />
        <LoginForm />
        <Welcome />
      </AuthProvider>
    </section>
  );
};
