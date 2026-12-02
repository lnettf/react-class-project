import { useSearchParams } from "react-router";
import { useFetch } from "../../hooks/useFetch";
import { useDebounce } from "../../hooks/useDebounce";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import { SearchBar } from "../../components/SearchBar/SearchBar";
import { EmptyMessage, ErrorMessage, Loading } from "../../components/FetchStatus/FetchStatus";

const SEARCH_URL = "https://dummyjson.com/products/search";
const LIMITS = ["6", "12", "24"];
const DEFAULT_LIMIT = "12";

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  // La búsqueda vive en la URL: /productos?q=phone&limit=6
  const search = searchParams.get("q") ?? "";
  const limit = searchParams.get("limit") ?? DEFAULT_LIMIT;

  // El input escribe en la URL al momento, pero el fetch espera 500 ms
  const debouncedSearch = useDebounce(search, 500);
  const url = `${SEARCH_URL}?q=${encodeURIComponent(debouncedSearch)}&limit=${limit}`;
  const { data, isLoading, error } = useFetch(url);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key); // input vacío → quitamos ?q=
    // replace: no guardar una entrada en el historial por cada tecla
    setSearchParams(next, { replace: true });
  };

  const products = data?.products ?? [];
  const status = isLoading ? "Buscando..." : data ? `${data.total} resultados` : "";

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-bold">Productos</h1>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          Mostrar
          <select
            value={limit}
            onChange={(e) => updateParam("limit", e.target.value === DEFAULT_LIMIT ? "" : e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2 py-1"
          >
            {LIMITS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>

      <SearchBar
        value={search}
        onChange={(e) => updateParam("q", e.target.value)}
        placeholder="Buscar productos (ej: phone)"
        status={status}
      />

      {error && <ErrorMessage>{error.message}</ErrorMessage>}
      {isLoading && products.length === 0 && <Loading />}
      {!isLoading && !error && products.length === 0 && (
        <EmptyMessage>No hay productos para "{debouncedSearch}"</EmptyMessage>
      )}

      <div
        className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 ${isLoading ? "opacity-50" : ""}`}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} to={`/productos/${product.id}`} />
        ))}
      </div>
    </section>
  );
};
