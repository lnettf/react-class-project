import { Link } from "react-router";

export const ProductCard = ({ product, to }) => {
  const { title, price, thumbnail, category, rating, discountPercentage } = product;

  return (
    <Link
      to={to}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative aspect-square bg-slate-50">
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain p-4 transition group-hover:scale-105"
        />
        {discountPercentage > 10 && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white">
            Oferta
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-xs uppercase tracking-wide text-slate-400">{category}</span>
        <h3 className="line-clamp-2 font-semibold text-slate-800">{title}</h3>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-indigo-600">{price} €</span>
          <span className="text-sm text-amber-500">★ {rating?.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
};
