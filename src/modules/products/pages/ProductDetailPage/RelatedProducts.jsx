import { PRODUCTS_URL } from "../../api";
import { useFetch } from "@/modules/core/hooks/useFetch";
import { ProductCard } from "../../components/ProductCard/ProductCard";

// Reto extra: otros productos de la misma categoría
export const RelatedProducts = ({ category, currentId }) => {
  const { data } = useFetch(`${PRODUCTS_URL}/category/${category}?limit=5`);
  const related = (data?.products ?? []).filter((p) => p.id !== currentId).slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xl font-bold">También te puede interesar</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} to={`/productos/${product.id}`} />
        ))}
      </div>
    </section>
  );
};
