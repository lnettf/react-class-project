import { Link, useNavigate, useParams } from "react-router";
import { useFetch } from "../../hooks/useFetch";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import { ErrorMessage, Loading } from "../../components/FetchStatus/FetchStatus";

const PRODUCTS_URL = "https://dummyjson.com/products";

// Reto extra: otros productos de la misma categoría
const RelatedProducts = ({ category, currentId }) => {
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

export const ProductDetailPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useFetch(`${PRODUCTS_URL}/${productId}`);

  // navigate(-1) vuelve a la página anterior CON su ?q=; un Link a /productos lo perdería
  const backButton = (
    <button
      type="button"
      onClick={() => navigate(-1)}
      className="mb-6 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200"
    >
      ← Volver
    </button>
  );

  if (isLoading) return <Loading />;

  if (error) {
    return (
      <section>
        {backButton}
        <ErrorMessage>
          {error.status === 404 ? "Producto no encontrado" : error.message}
        </ErrorMessage>
        <Link to="/productos" className="mt-4 inline-block text-indigo-600 hover:underline">
          Ver todos los productos
        </Link>
      </section>
    );
  }

  const isOffer = product.discountPercentage > 10;
  const originalPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <section>
      {backButton}

      <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2">
        <div className="flex items-center justify-center rounded-xl bg-slate-50 p-6">
          <img
            src={product.images?.[0] ?? product.thumbnail}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-sm uppercase tracking-wide text-slate-400">{product.category}</span>
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-amber-500">★ {product.rating?.toFixed(1)}</p>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-indigo-600">{product.price} €</span>
            {isOffer && (
              <>
                <span className="text-lg text-slate-400 line-through">{originalPrice} €</span>
                <span className="rounded-full bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white">
                  Oferta -{Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <p className="text-slate-600">{product.description}</p>

          <p className={product.stock > 0 ? "text-emerald-600" : "text-red-600"}>
            {product.stock > 0 ? `${product.stock} unidades en stock` : "Sin stock"}
          </p>
        </div>
      </div>

      <RelatedProducts category={product.category} currentId={product.id} />
    </section>
  );
};
