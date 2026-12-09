import { useState } from "react";
import { Link } from "react-router";
import { USERS_URL } from "../../api";
import { useForm } from "@/modules/core/hooks/useForm";
import { ErrorMessage } from "@/modules/core/components/FetchStatus/FetchStatus";
import { UserForm } from "./UserForm";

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
  // Valores, errores y handleChange salen del custom hook
  const { values, errors, handleChange, isValid, reset } = useForm(INITIAL_FORM, validate);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [createdUser, setCreatedUser] = useState(null);

  const handleReset = () => {
    reset();
    setSubmitError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid()) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setCreatedUser(null);
    try {
      const res = await fetch(USERS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`Error ${res.status} while creating the user`);
      // jsonplaceholder no guarda nada de verdad: siempre devuelve id 11
      setCreatedUser(await res.json());
      reset();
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
          values={values}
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
