import { Link, NavLink, Outlet } from "react-router";

const LINKS = [
  { to: "/", label: "Inicio", end: true },
  { to: "/productos", label: "Productos" },
  // `end` para que "Usuarios" no se marque también en /usuarios/nuevo
  { to: "/usuarios", label: "Usuarios", end: true },
  { to: "/usuarios/nuevo", label: "Nuevo usuario" },
];

const navClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
  }`;

export const MainLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="text-xl font-bold text-indigo-600">
            🛒 Mi tienda
          </Link>
          <nav className="flex flex-wrap gap-1">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={navClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-4 px-4 py-4 text-sm text-slate-500">
          <span>Curso de React · 2026</span>
          <Link to="/ejercicios/use-effect" className="hover:text-indigo-600">
            Ejercicios
          </Link>
        </div>
      </footer>
    </div>
  );
};
