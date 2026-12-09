import { Link, useParams } from "react-router";
import { PRODUCTS_URL } from "../../api";
import { useFetch } from "@/modules/core/hooks/useFetch";
import { BackButton } from "@/modules/core/components/BackButton/BackButton";
import { ErrorMessage, Loading } from "@/modules/core/components/FetchStatus/FetchStatus";
import { RelatedProducts } from "./RelatedProducts";

export const ProductDetailPage = () => {
  const { productId } = useParams();
  const { data: product, isLoading, error } = useFetch(`${PRODUCTS_URL}/${productId}`);

  if (isLoading) return <Loading />;

  if (error) {
    return (
      <section className="flex flex-col items-start gap-4">
        <BackButton />
        <ErrorMessage>{error.status === 404 ? "Producto no encontrado" : error.message}</ErrorMessage>
        <Link to="/productos" className="text-indigo-600 hover:underline">
          Ver todos los productos
        </Link>
      </section>
    );
  }

  const isOffer = product.discountPercentage > 10;
  const originalPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <section>
      <div className="mb-6">
        <BackButton />
      </div>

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
