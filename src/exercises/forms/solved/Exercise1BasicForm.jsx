import { useState } from "react";
import styles from "../../Exercises.module.css";

// SOLUCIÓN · Ejercicio 1 — un objeto en el estado y un handler por campo

const INITIAL_FORM = { name: "", email: "", message: "" };
const MAX_MESSAGE = 200;

export const Exercise1BasicForm = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [sent, setSent] = useState(null);

  // Un handler por campo: copiamos el objeto (...form) y cambiamos SOLO un campo
  const handleNameChange = (e) => setForm({ ...form, name: e.target.value });
  const handleEmailChange = (e) => setForm({ ...form, email: e.target.value });
  const handleMessageChange = (e) => setForm({ ...form, message: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault(); // sin esto, el navegador recarga la página
    setSent(form);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSent(null);
  };

  // Reto: no se puede enviar si algún campo está vacío
  const isIncomplete = !form.name.trim() || !form.email.trim() || !form.message.trim();

  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Ejercicio 1 · Formulario de contacto</h2>

      <form onSubmit={handleSubmit} className="flex flex-col">
        <label className="flex flex-col">
          Nombre
          <input
            className={styles.input}
            placeholder="Tu nombre"
            value={form.name}
            onChange={handleNameChange}
          />
        </label>

        <label className="flex flex-col">
          Email
          <input
            className={styles.input}
            type="email"
            placeholder="tu@email.com"
            value={form.email}
            onChange={handleEmailChange}
          />
        </label>

        <label className="flex flex-col">
          Mensaje
          <textarea
            className={styles.input}
            rows={4}
            placeholder="Escribe tu mensaje"
            maxLength={MAX_MESSAGE}
            value={form.message}
            onChange={handleMessageChange}
          />
        </label>
        <small>
          {form.message.length} / {MAX_MESSAGE}
        </small>

        <div className={styles.row}>
          <button className={styles.button} type="submit" disabled={isIncomplete}>
            Enviar
          </button>
          <button className={styles.buttonSecondary} type="button" onClick={handleReset}>
            Limpiar
          </button>
        </div>
      </form>

      {sent && (
        <>
          <p>
            ¡Gracias, {sent.name}! Te escribiremos a {sent.email}.
          </p>
          <pre>{JSON.stringify(sent, null, 2)}</pre>
        </>
      )}

      <pre>{JSON.stringify(form, null, 2)}</pre>
    </section>
  );
};
