import { PrimaryButton } from "./ui";

const Hero = () => {
  return (
    <section className="relative min-h-[calc(100svh-104px)] flex items-end overflow-hidden">
      {/* Full-bleed food photography */}
      <div className="absolute inset-0">
        <img
          src="/steak.jpg"
          alt="Signature dish from Biya's Kitchen"
          className="w-full h-full object-cover scale-105 animate-fade-in"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/78 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        <div className="absolute inset-0 bg-noise opacity-30" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 pb-16 md:pb-20 pt-20">
        <div className="max-w-2xl">
          <p className="animate-fade-up text-gold text-xs md:text-sm tracking-[0.28em] uppercase font-medium mb-5">
            Biya&apos;s Kitchen
          </p>

          <h1 className="animate-fade-up delay-1 font-display text-5xl sm:text-6xl lg:text-7xl text-cream leading-[1.05] text-balance">
            Flavors worth
            <span className="italic text-gold"> coming home to</span>
          </h1>

          <p className="animate-fade-up delay-2 mt-6 text-cream/75 text-base md:text-lg leading-relaxed max-w-lg">
            Freshly prepared meals from a kitchen that cares — bold taste,
            careful ingredients, and delivery that arrives while it&apos;s still
            perfect.
          </p>

          <div className="animate-fade-up delay-3 flex flex-wrap gap-3 mt-9">
            <PrimaryButton to="/menu" className="rounded-xl">
              Order Now
            </PrimaryButton>
            <PrimaryButton to="/menu" variant="secondary" className="rounded-xl">
              Explore Menu
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
