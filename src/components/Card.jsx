import { useCart } from "../context/CartContext";

const Card = ({ food }) => {
  const { addItem } = useCart();

  if (!food) return null;

  return (
    <article className="group flex flex-col bg-surface border border-line rounded-2xl overflow-hidden shadow-[0_8px_30px_-18px_rgba(20,17,15,0.35)] hover:shadow-[0_18px_40px_-16px_rgba(20,17,15,0.4)] hover:-translate-y-1.5 transition-all duration-500">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-80" />

        <span className="absolute top-3 left-3 bg-cream/95 text-ink text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-md">
          {food.category}
        </span>

        {food.rating ? (
          <span className="absolute top-3 right-3 bg-ink/80 text-cream text-xs font-medium px-2.5 py-1 rounded-md backdrop-blur-sm">
            ★ {food.rating}
          </span>
        ) : null}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl text-ink leading-tight">
            {food.name}
          </h3>
          <p className="text-chili font-semibold text-lg shrink-0">
            ${food.price}
          </p>
        </div>

        <p className="text-muted text-sm mt-2 leading-relaxed line-clamp-2 flex-1">
          {food.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 pt-4 border-t border-line">
          <span className="text-xs text-muted tracking-wide">
            {food.deliveryTime ?? "20-25 min"}
          </span>

          <button
            type="button"
            onClick={() => addItem(food)}
            className="inline-flex items-center gap-2 bg-chili text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-chili-dark active:scale-[0.98] transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default Card;
