import { useState } from "react";
import styles from "../../Exercises.module.css";

// SOLUCIÓN · Ejercicio 2 — un solo handleChange con [name]: value

const INITIAL_FORM = {
  username: "",
  email: "",
  password: "",
  country: "",
  newsletter: false,
};

const validate = (form) => {
  const errors = {};
  if (!form.username.trim()) errors.username = "Obligatorio";
  if (!form.email.includes("@")) errors.email = "Email no válido";
  if (form.password.length < 6) errors.password = "Mínimo 6 caracteres";
  if (!form.country) errors.country = "Elige un país";
  return errors;
};

export const Exercise2DynamicForm = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [createdUser, setCreatedUser] = useState(null);

  // UN solo handler: la clave sale del atributo `name` del input que ha cambiado
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setCreatedUser(form.username);
    setForm(INITIAL_FORM);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setCreatedUser(null);
  };

  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Ejercicio 2 · Registro con un solo handleChange</h2>

      <form onSubmit={handleSubmit} className="flex flex-col" noValidate>
        <label className="flex flex-col">
          Usuario
          <input
            className={styles.input}
            name="username"
            placeholder="usuario123"
            value={form.username}
            onChange={handleChange}
          />
        </label>
        {errors.username && <p className={styles.error}>{errors.username}</p>}

        <label className="flex flex-col">
          Email
          <input
            className={styles.input}
            name="email"
            type="email"
            placeholder="tu@email.com"
            value={form.email}
            onChange={handleChange}
          />
        </label>
        {errors.email && <p className={styles.error}>{errors.email}</p>}

        <label className="flex flex-col">
          Contraseña
          <input
            className={styles.input}
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
        </label>
        {errors.password && <p className={styles.error}>{errors.password}</p>}

        <label className="flex flex-col">
          País
          <select
            className={styles.input}
            name="country"
            value={form.country}
            onChange={handleChange}
          >
            <option value="">-- Elige un país --</option>
            <option value="es">España</option>
            <option value="mx">México</option>
            <option value="ar">Argentina</option>
            <option value="co">Colombia</option>
          </select>
        </label>
        {errors.country && <p className={styles.error}>{errors.country}</p>}

        <label>
          <input
            type="checkbox"
            name="newsletter"
            checked={form.newsletter}
            onChange={handleChange}
          />{" "}
          Quiero recibir la newsletter
        </label>

        <div className={styles.row}>
          <button className={styles.button} type="submit">
            Crear cuenta
          </button>
          <button className={styles.buttonSecondary} type="button" onClick={handleReset}>
            Limpiar
          </button>
        </div>
      </form>

      {createdUser && <p>Cuenta creada para {createdUser}</p>}

      <pre>{JSON.stringify(form, null, 2)}</pre>
    </section>
  );
};
