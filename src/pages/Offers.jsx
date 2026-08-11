import { Link } from "react-router-dom";
import SectionHeading, { PrimaryButton } from "../components/ui";

const offers = [
  {
    id: 1,
    title: "20% OFF on Pizza",
    code: "PIZZA20",
    description: "Enjoy our signature pizzas with an exclusive 20% discount.",
    image: "/pizza2.jpg",
  },
  {
    id: 2,
    title: "Buy 1 Get 1 Burger",
    code: "BURGERBOGO",
    description: "Order one burger and get another absolutely free.",
    image: "/burger.jpg",
  },
  {
    id: 3,
    title: "Free Drink",
    code: "FREEDRINK",
    description: "Get a free cold drink on orders above $25.",
    image: "/shake1.jpg",
  },
  {
    id: 4,
    title: "30% OFF Desserts",
    code: "SWEET30",
    description: "Treat yourself with desserts at 30% off — limited time.",
    image: "/cake.jpg",
  },
];

const Offers = () => {
  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      alert(`Copied ${code}`);
    } catch {
      alert(`Use code: ${code}`);
    }
  };

  return (
    <section className="pb-20 pt-8 md:pt-12">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Limited time"
          title="Special offers"
          description="Save more with exclusive deals from Biya's Kitchen — claim a code and order in minutes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {offers.map((offer) => (
            <article
              key={offer.id}
              className="group grid sm:grid-cols-[1.05fr_1fr] overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_10px_35px_-20px_rgba(20,17,15,0.35)] hover:-translate-y-1 transition-all duration-500"
            >
              <div className="relative min-h-[200px] overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent sm:bg-gradient-to-r" />
              </div>

              <div className="p-6 md:p-7 flex flex-col justify-center">
                <h2 className="font-display text-3xl text-ink leading-tight">
                  {offer.title}
                </h2>
                <p className="text-muted mt-3 text-sm leading-relaxed">
                  {offer.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => copyCode(offer.code)}
                    className="font-mono text-sm tracking-wider bg-cream-dark text-chili px-3.5 py-2 rounded-lg border border-gold-soft/60 hover:bg-gold-soft/50 transition"
                    title="Copy code"
                  >
                    {offer.code}
                  </button>
                  <Link
                    to="/menu"
                    className="text-sm font-semibold text-ink hover:text-chili transition"
                  >
                    Order now →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-ink text-cream px-8 py-10 md:px-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-gold text-xs tracking-[0.22em] uppercase mb-2">
                Hungry now?
              </p>
              <h3 className="font-display text-3xl md:text-4xl">
                Apply your code at checkout
              </h3>
            </div>
            <PrimaryButton to="/menu" className="rounded-xl shrink-0">
              Browse menu
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offers;
