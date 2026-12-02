// Mensajes de "Cargando...", error y "sin resultados" con el mismo estilo en toda la tienda

export const Loading = () => (
  <div className="flex items-center gap-3 py-10 text-slate-500">
    <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
    Cargando...
  </div>
);

export const ErrorMessage = ({ children }) => (
  <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">{children}</p>
);

export const EmptyMessage = ({ children }) => (
  <p className="py-10 text-center text-slate-500">{children}</p>
);
