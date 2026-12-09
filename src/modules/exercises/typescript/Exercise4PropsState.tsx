import { useState } from "react";
import styles from "../Exercises.module.css";

/*
  EJERCICIO 4 — TS en React: props, useState y eventos

  Este ejercicio SÍ se ve en la página, y funciona ya. Pero TypeScript da errores:
  arréglalos todos (npm run typecheck → 0 errores en este fichero).

  Recordatorio:
    type ButtonProps = { label: string; onClick: () => void; size?: "sm" | "lg" };
    const Button = ({ label, onClick, size = "sm" }: ButtonProps) => ...

    children: ReactNode                         ← cualquier cosa que React sabe pintar
    useState(0)                                 ← TS infiere number, no hace falta <number>
    useState<User | null>(null)                 ← aquí SÍ: con null solo, el tipo sería `null`
    (e: ChangeEvent<HTMLInputElement>) => ...
    (e: FormEvent<HTMLFormElement>) => ...

  Enunciado:
  1. Badge: crea `type BadgeVariant = "success" | "warning" | "danger"` y
     `type BadgeProps` (variant opcional, children de tipo ReactNode). Tipa las props.
     Anota VARIANT_STYLES como Record<BadgeVariant, CSSProperties>.
  2. UserPanel: crea `type User = { name: string; email: string }` y arregla el
     useState para que pueda guardar un User o null.
  3. SignupForm: tipa el estado del formulario (type SignupForm) y los eventos de
     handleChange (sirve para el input Y el select) y handleSubmit.
     `plan` solo puede ser "free" o "pro".

  Pistas:
  - Pasa el ratón por encima de `user` en UserPanel: ¿por qué es de tipo `null`?
  - Un handler para input y select a la vez:
      ChangeEvent<HTMLInputElement | HTMLSelectElement>
  - Para el `plan` del select, `e.target.value` es string. ¿Cómo le dices a TS que es un Plan?
    (as Plan, o mejor: comprueba el valor antes de guardarlo)

  Reto extra:
  - Haz que <Badge> acepte además cualquier prop de un <span> (title, onClick...):
      type BadgeProps = ComponentProps<"span"> & { variant?: BadgeVariant };
*/

// ─── 1 · Props ───
// TODO 1: type BadgeVariant, type BadgeProps

const VARIANT_STYLES = {
  success: { background: "#dcfce7", color: "#166534" },
  warning: { background: "#fef9c3", color: "#854d0e" },
  danger: { background: "#fee2e2", color: "#991b1b" },
};

const Badge = ({ variant = "success", children }) => {
  return (
    <span style={{ ...VARIANT_STYLES[variant], padding: "2px 10px", borderRadius: 999, fontSize: 14 }}>
      {children}
    </span>
  );
};

// ─── 2 · useState con null ───
// TODO 2: type User

const UserPanel = () => {
  const [user, setUser] = useState(null);
  const [visits, setVisits] = useState(0); // ✅ aquí TS ya sabe que es number

  return (
    <div className={styles.row}>
      {user ? (
        <>
          <span>
            👤 {user.name} ({user.email}) · visitas: {visits}
          </span>
          <button className={styles.button} onClick={() => setVisits((v) => v + 1)}>
            +1 visita
          </button>
          <button className={styles.buttonSecondary} onClick={() => setUser(null)}>
            Salir
          </button>
        </>
      ) : (
        <button className={styles.button} onClick={() => setUser({ name: "Ana", email: "ana@tienda.com" })}>
          Entrar como Ana
        </button>
      )}
    </div>
  );
};

// ─── 3 · Eventos ───
// TODO 3: type Plan, type SignupForm

const SignupForm = () => {
  const [form, setForm] = useState({ email: "", plan: "free" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`Alta de ${form.email} en el plan ${form.plan.toUpperCase()}`);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.row}>
      <input className={styles.input} name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <select className={styles.input} name="plan" value={form.plan} onChange={handleChange}>
        <option value="free">Free</option>
        <option value="pro">Pro</option>
      </select>
      <button className={styles.button}>Darme de alta</button>
      {message && <Badge variant={form.plan === "pro" ? "warning" : "success"}>{message}</Badge>}
    </form>
  );
};

export const Exercise4PropsState = () => {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Ejercicio 4 · Props, useState y eventos</h2>
      <p className={styles.row}>
        <Badge>En stock</Badge>
        <Badge variant="warning">Últimas unidades</Badge>
        <Badge variant="danger">Agotado</Badge>
      </p>
      <UserPanel />
      <SignupForm />
    </section>
  );
};

// ───────── Comprobaciones: NO las toques ─────────
export const OkBadge = () => <Badge variant="danger">Hola</Badge>;
// @ts-expect-error — "info" no es una variante
export const BadBadge = () => <Badge variant="info">Hola</Badge>;
