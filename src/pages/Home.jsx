import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Card from "../components/Card";
import foods, { categories } from "../data/Food.js";
import SectionHeading, { PrimaryButton } from "../components/ui";

const Home = () => {
  const featured = foods.slice(0, 6);

  return (
    <>
      <Hero />

      {/* Categories strip */}
      <section className="relative py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Browse"
            title="What are you craving?"
            description="From wood-fired pizzas to late-night desserts — pick a category and start ordering."
            align="left"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/menu?category=${encodeURIComponent(category.name)}`}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] border border-line animate-fade-up"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-xl text-cream">{category.name}</h3>
                  <p className="text-cream/60 text-xs mt-1 tracking-wide uppercase opacity-0 group-hover:opacity-100 transition">
                    View dishes
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured menu */}
      <section className="py-6 md:py-10 pb-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 md:mb-14">
            <SectionHeading
              eyebrow="Chef's picks"
              title="Popular right now"
              description="Guest favorites prepared fresh and delivered hot."
              align="left"
              noMargin
            />
            <PrimaryButton
              to="/menu"
              variant="outline"
              className="rounded-xl shrink-0 self-start"
            >
              View full menu
            </PrimaryButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featured.map((food) => (
              <Card key={food.id} food={food} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience / about teaser */}
      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2 min-h-[520px]">
          <div className="relative min-h-[280px] lg:min-h-full">
            <img
              src="/pasta.jpg"
              alt="Fresh pasta preparation"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/25" />
          </div>

          <div className="bg-ink text-cream px-8 py-14 md:px-14 md:py-20 flex flex-col justify-center relative">
            <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
            <div className="relative max-w-lg">
              <p className="text-gold text-xs tracking-[0.24em] uppercase mb-4">
                Our kitchen
              </p>
              <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">
                Cooking that feels personal — plated for delivery
              </h2>
              <p className="mt-5 text-cream/65 leading-relaxed">
                Biya&apos;s Kitchen started with one belief: takeout should taste
                like it came from a dining room you love. We source carefully,
                cook deliberately, and pack every order so the first bite still
                sings.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryButton to="/about" className="rounded-xl">
                  Our story
                </PrimaryButton>
                <PrimaryButton to="/contact" variant="secondary" className="rounded-xl">
                  Visit us
                </PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery promise */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-3 gap-8 md:gap-6">
            {[
              {
                title: "Kitchen-fresh",
                text: "Every dish is prepared to order — never sitting under a heat lamp.",
              },
              {
                title: "Thoughtful packaging",
                text: "Designed to travel well so sauces stay vibrant and fries stay crisp.",
              },
              {
                title: "On-time delivery",
                text: "Most orders arrive within 25–35 minutes across our delivery zones.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-t border-line-strong pt-6"
              >
                <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-3 text-muted leading-relaxed text-sm md:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
