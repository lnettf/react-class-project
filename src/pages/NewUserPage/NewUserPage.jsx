import { useState } from "react";
import { Link } from "react-router";
import { UserForm } from "./UserForm";
import { ErrorMessage } from "../../components/FetchStatus/FetchStatus";

const USERS_URL = "https://jsonplaceholder.typicode.com/users";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  city: "",
  acceptTerms: false,
};

const validate = (form) => {
  const errors = {};
  if (!form.name.trim()) errors.name = "El nombre es obligatorio";
  if (!form.email.includes("@")) errors.email = "Email no válido";
  if (form.phone && !/^[\d\s+]{9,}$/.test(form.phone)) errors.phone = "Teléfono no válido";
  if (!form.acceptTerms) errors.acceptTerms = "Tienes que aceptar las condiciones";
  return errors;
};

export const NewUserPage = () => {
  // TODO el formulario en UN solo estado
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [createdUser, setCreatedUser] = useState(null);

  // UN solo handleChange: la clave sale del `name` del input (también checkbox y select)
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setCreatedUser(null);
    try {
      const res = await fetch(USERS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Error ${res.status} al crear el usuario`);
      // jsonplaceholder no guarda nada de verdad: siempre devuelve id 11
      setCreatedUser(await res.json());
      setForm(INITIAL_FORM);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-2xl">
      <Link to="/usuarios" className="mb-6 inline-block text-sm text-slate-500 hover:text-indigo-600">
        ← Volver a usuarios
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-1 text-2xl font-bold">Nuevo usuario</h1>
        <p className="mb-6 text-slate-500">Los campos con * son obligatorios.</p>

        {createdUser && (
          <p className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-700">
            ✅ Usuario <strong>{createdUser.name}</strong> creado con id {createdUser.id}
          </p>
        )}
        {submitError && (
          <div className="mb-6">
            <ErrorMessage>{submitError}</ErrorMessage>
          </div>
        )}

        <UserForm
          values={form}
          errors={errors}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
          isSubmitting={isSubmitting}
        />
      </div>
    </section>
  );
};
