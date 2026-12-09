import { useNavigate } from "react-router";

// navigate(-1) vuelve a la página anterior CON su ?q=; un Link a /productos lo perdería
export const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
    >
      ← Volver
    </button>
  );
};
