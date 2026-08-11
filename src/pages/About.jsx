import SectionHeading, { PrimaryButton } from "../components/ui";

const values = [
  {
    title: "Seasonal ingredients",
    text: "We cook with what's fresh — quality produce, careful sourcing, and recipes that respect the ingredient.",
  },
  {
    title: "Hospitality first",
    text: "Whether you dine in spirit or order to your door, every detail is shaped around warmth and care.",
  },
  {
    title: "Delivery done right",
    text: "Packaging, timing, and temperature matter. We treat delivery as part of the dining experience.",
  },
];

const About = () => {
  return (
    <>
      {/* About hero */}
      <section className="relative min-h-[52vh] flex items-end overflow-hidden">
        <img
          src="/salad.jpg"
          alt="Fresh ingredients at Biya's Kitchen"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-8 pb-14 pt-24">
          <p className="text-gold text-xs tracking-[0.24em] uppercase mb-3 animate-fade-up">
            About us
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-cream max-w-3xl leading-[1.05] animate-fade-up delay-1">
            A kitchen built on flavor, care, and community
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="From home recipes to your table"
              description="Biya's Kitchen began as a love letter to home cooking — generous portions, honest flavors, and meals that bring people together."
              align="left"
            />
            <p className="text-muted leading-relaxed -mt-6 mb-8">
              Today we serve Karachi with the same spirit: a modern restaurant
              experience designed for delivery without sacrificing the soul of
              a real kitchen. Every plate is prepared to order by a team that
              takes pride in the craft.
            </p>
            <PrimaryButton to="/menu" className="rounded-xl">
              Taste the menu
            </PrimaryButton>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="/burger.jpg"
              alt="Signature burger"
              className="rounded-2xl object-cover h-52 sm:h-64 w-full mt-8"
            />
            <img
              src="/cake.jpg"
              alt="House dessert"
              className="rounded-2xl object-cover h-52 sm:h-64 w-full"
            />
            <img
              src="/sushi.jpg"
              alt="Fresh sushi"
              className="rounded-2xl object-cover h-52 sm:h-64 w-full col-span-2"
            />
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="What we believe"
            title="The Biya's Kitchen promise"
            light
          />
          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            {values.map((value) => (
              <div key={value.title} className="border-t border-cream/15 pt-6">
                <h3 className="font-display text-2xl text-cream">{value.title}</h3>
                <p className="mt-3 text-cream/60 text-sm leading-relaxed">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-display text-4xl md:text-5xl text-ink">
            Ready when you are
          </h2>
          <p className="text-muted mt-4 mb-8 leading-relaxed">
            Order for dinner tonight, or plan something special — we&apos;re in
            the kitchen.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <PrimaryButton to="/menu" className="rounded-xl">
              Order Now
            </PrimaryButton>
            <PrimaryButton to="/contact" variant="outline" className="rounded-xl">
              Contact us
            </PrimaryButton>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
