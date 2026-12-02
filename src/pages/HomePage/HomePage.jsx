import { Link } from "react-router";

export const HomePage = () => {
  return (
    <section className="flex flex-col items-center gap-6 py-16 text-center">
      <span className="rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-700">
        Proyecto del curso de React
      </span>
      <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
        Bienvenido a <span className="text-indigo-600">Mi tienda</span>
      </h1>
      <p className="max-w-xl text-lg text-slate-600">
        Productos de verdad, usuarios de verdad y un formulario de alta. Todo con React Router,
        useEffect, fetch y formularios controlados.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/productos"
          className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow hover:bg-indigo-700"
        >
          Ver productos
        </Link>
        <Link
          to="/usuarios"
          className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100"
        >
          Ver usuarios
        </Link>
      </div>
    </section>
  );
};
