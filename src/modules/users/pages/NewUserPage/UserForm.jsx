// Componente SOLO de presentación: no tiene estado, todo llega por props desde NewUserPage.

const CITIES = ["Madrid", "Barcelona", "Valencia", "Sevilla"];

const inputClass = (hasError) =>
  `w-full rounded-lg border bg-white px-3 py-2 outline-none focus:ring-2 ${
    hasError
      ? "border-red-400 focus:ring-red-200"
      : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"
  }`;

const FieldError = ({ message }) =>
  message ? <p className="mt-1 text-sm text-red-600">{message}</p> : null;

export const UserForm = ({ values, errors, onChange, onSubmit, onReset, isSubmitting }) => {
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Nombre *
        </label>
        <input
          id="name"
          name="name"
          value={values.name}
          onChange={onChange}
          placeholder="Leanne Graham"
          className={inputClass(errors.name)}
        />
        <FieldError message={errors.name} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={onChange}
            placeholder="leanne@tienda.com"
            className={inputClass(errors.email)}
          />
          <FieldError message={errors.email} />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium">
            Teléfono
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={onChange}
            placeholder="600 123 456"
            className={inputClass(errors.phone)}
          />
          <FieldError message={errors.phone} />
        </div>
      </div>

      <div>
        <label htmlFor="city" className="mb-1 block text-sm font-medium">
          Ciudad
        </label>
        <select
          id="city"
          name="city"
          value={values.city}
          onChange={onChange}
          className={inputClass(errors.city)}
        >
          <option value="">-- Elige una ciudad --</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="acceptTerms"
            checked={values.acceptTerms}
            onChange={onChange}
            className="h-4 w-4 accent-indigo-600"
          />
          Acepto las condiciones *
        </label>
        <FieldError message={errors.acceptTerms} />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Enviando..." : "Crear usuario"}
        </button>
        <button
          type="button"
          onClick={onReset}
          disabled={isSubmitting}
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-100"
        >
          Limpiar
        </button>
      </div>
    </form>
  );
};
