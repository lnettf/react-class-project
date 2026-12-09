import { PRODUCTS_URL } from "../../api";
import { useFetch } from "@/modules/core/hooks/useFetch";
import { useDebounce } from "@/modules/core/hooks/useDebounce";
import { useSearchParam } from "@/modules/core/hooks/useSearchParam";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import { SearchBar } from "@/modules/core/components/SearchBar/SearchBar";
import { EmptyMessage, ErrorMessage, Loading } from "@/modules/core/components/FetchStatus/FetchStatus";

const LIMITS = ["6", "12", "24"];

export const ProductsPage = () => {
  // La búsqueda vive en la URL: /productos?q=phone&limit=6
  const [search, setSearch] = useSearchParam("q");
  const [limit, setLimit] = useSearchParam("limit", "12");

  // El input escribe en la URL al momento, pero el fetch espera 500 ms
  const debouncedSearch = useDebounce(search, 500);
  const { data, isLoading, error } = useFetch(
    `${PRODUCTS_URL}/search?q=${encodeURIComponent(debouncedSearch)}&limit=${limit}`,
  );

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
            onChange={(e) => setLimit(e.target.value)}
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
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar productos (ej: phone)"
        status={status}
      />

      {error && <ErrorMessage>{error.message}</ErrorMessage>}
      {isLoading && products.length === 0 && <Loading />}
      {!isLoading && !error && products.length === 0 && (
        <EmptyMessage>No hay productos para "{debouncedSearch}"</EmptyMessage>
      )}

      <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 ${isLoading ? "opacity-50" : ""}`}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} to={`/productos/${product.id}`} />
        ))}
      </div>
    </section>
  );
};
