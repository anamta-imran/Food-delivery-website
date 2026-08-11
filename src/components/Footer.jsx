import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative mt-20 bg-ink text-cream overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none" />
      <div className="absolute -top-24 right-0 w-80 h-80 rounded-full bg-chili/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="lg:col-span-1">
            <Link to="/" className="font-display text-3xl tracking-tight">
              Biya&apos;s <span className="italic text-gold">Kitchen</span>
            </Link>
            <p className="mt-4 text-cream/65 leading-relaxed text-sm max-w-xs">
              Crafted meals, warm hospitality, and reliable delivery — a modern
              kitchen built for everyday cravings.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold mb-4">
              Explore
            </h3>
            <ul className="space-y-3 text-cream/75 text-sm">
              <li>
                <Link to="/" className="hover:text-cream transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-cream transition">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cream transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-cream transition">
                  Categories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold mb-4">
              Menu
            </h3>
            <ul className="space-y-3 text-cream/75 text-sm">
              <li>
                <Link to="/menu" className="hover:text-cream transition">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-cream transition">
                  Special Offers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cream transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-cream/75 text-sm">
              <li>Karachi, Pakistan</li>
              <li>
                <a href="tel:+923001234567" className="hover:text-cream transition">
                  +92 300 1234567
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@biyaskitchen.com"
                  className="hover:text-cream transition"
                >
                  hello@biyaskitchen.com
                </a>
              </li>
            </ul>

            <div className="flex gap-3 mt-6">
              {["Fb", "Ig", "X", "Yt"].map((label) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-cream/15 text-cream/70 text-xs font-semibold flex items-center justify-center hover:bg-cream hover:text-ink transition"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-cream/45 tracking-wide">
          <p>© {new Date().getFullYear()} Biya&apos;s Kitchen. All rights reserved.</p>
          <p>Crafted for food lovers · Portfolio-ready experience</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
