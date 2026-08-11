import { Link } from "react-router-dom";
import { categories } from "../data/Food";
import SectionHeading from "../components/ui";

const Categories = () => {
  return (
    <section className="pb-20 pt-8 md:pt-12">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Collections"
          title="Browse by category"
          description="Discover your next meal by mood — savory classics, fresh salads, and sweet finishes."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/menu?category=${encodeURIComponent(category.name)}`}
              className="group relative overflow-hidden rounded-2xl min-h-[280px] border border-line"
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
              <div className="absolute inset-0 p-7 flex flex-col justify-end">
                <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">
                  Category
                </p>
                <h3 className="font-display text-4xl text-cream">{category.name}</h3>
                <span className="mt-3 inline-flex text-sm text-cream/70 group-hover:text-cream transition">
                  Explore dishes →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
