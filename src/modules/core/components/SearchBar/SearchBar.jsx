export const SearchBar = ({ value, onChange, placeholder, status }) => {
  return (
    <div className="mb-6">
      <label className="relative block">
        <span className="sr-only">Buscar</span>
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">🔍</span>
        <input
          type="search"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
      </label>
      {status && <p className="mt-2 text-sm text-slate-500">{status}</p>}
    </div>
  );
};
