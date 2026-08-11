import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Card from "../components/Card";
import foods from "../data/Food";
import FoodModal from "../components/FoodModal";
import SectionHeading from "../components/ui";

const Menu = () => {
  const [isOpen, setOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") || "All";
  const searchQuery = (searchParams.get("search") || "").toLowerCase();

  const allCategories = useMemo(
    () => ["All", ...Array.from(new Set(foods.map((f) => f.category)))],
    [],
  );

  const filtered = useMemo(() => {
    return foods.filter((food) => {
      const matchesCategory =
        activeCategory === "All" || food.category === activeCategory;
      const matchesSearch =
        !searchQuery ||
        food.name.toLowerCase().includes(searchQuery) ||
        food.description.toLowerCase().includes(searchQuery) ||
        food.category.toLowerCase().includes(searchQuery);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const setCategory = (category) => {
    const next = new URLSearchParams(searchParams);
    if (category === "All") next.delete("category");
    else next.set("category", category);
    setSearchParams(next);
  };

  return (
    <section className="pb-20 pt-8 md:pt-12">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Full menu"
            title="Order from Biya's Kitchen"
            description="Filter by category, search your favorites, and add dishes to your cart in a tap."
            align="left"
          />

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="self-start lg:self-auto inline-flex items-center gap-2 border border-line bg-surface text-ink px-5 py-3 rounded-xl text-sm font-semibold hover:border-chili hover:text-chili transition"
          >
            <span className="text-lg leading-none">+</span> Add new item
          </button>
        </div>

        <FoodModal isOpen={isOpen} onClose={() => setOpen(false)} />

        {/* Category filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scroll-thin -mx-1 px-1">
          {allCategories.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setCategory(category)}
                className={`shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium border transition ${
                  active
                    ? "bg-ink text-cream border-ink"
                    : "bg-surface text-ink border-line hover:border-ink/30"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {searchQuery ? (
          <p className="text-sm text-muted mb-6">
            Showing results for{" "}
            <span className="text-ink font-medium">&ldquo;{searchQuery}&rdquo;</span>
            {" · "}
            <button
              type="button"
              className="text-chili hover:underline"
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.delete("search");
                setSearchParams(next);
              }}
            >
              Clear search
            </button>
          </p>
        ) : null}

        {filtered.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-line-strong rounded-2xl bg-surface/60">
            <h3 className="font-display text-3xl text-ink">No dishes found</h3>
            <p className="text-muted mt-2 mb-6">
              Try another category or clear your search.
            </p>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="text-chili font-medium hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filtered.map((food) => (
              <Card key={food.id} food={food} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
