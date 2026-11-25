import { Link, useLocation } from "react-router";

export const NotFoundPage = () => {
  const { pathname } = useLocation();

  return (
    <section className="flex flex-col items-center gap-4 py-20 text-center">
      <p className="text-8xl font-black text-indigo-200">404</p>
      <h1 className="text-2xl font-bold">Página no encontrada</h1>
      <p className="text-slate-500">
        La ruta <code className="rounded bg-slate-200 px-1.5 py-0.5">{pathname}</code> no existe.
      </p>
      <Link to="/" className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700">
        Volver al inicio
      </Link>
    </section>
  );
};
