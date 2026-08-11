import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/categories", label: "Categories" },
  { to: "/offers", label: "Offers" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { openCart, count } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/menu?search=${encodeURIComponent(q)}` : "/menu");
    setMobileOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `relative text-sm font-medium tracking-wide transition-colors ${
      isActive ? "text-chili" : "text-ink/80 hover:text-chili"
    }`;

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50">
        <div className="bg-ink text-cream/80 text-[11px] tracking-[0.18em] uppercase">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-2 flex justify-between gap-4">
            <span>Fresh kitchen · Delivery from 25 min</span>
            <span className="hidden sm:inline">Karachi, Pakistan</span>
          </div>
        </div>

        <nav className="bg-cream/90 backdrop-blur-md border-b border-line">
          <div className="max-w-7xl mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between gap-4">
            <Link to="/" className="shrink-0 group" onClick={() => setMobileOpen(false)}>
              <span className="font-display text-[1.85rem] md:text-[2.05rem] leading-none text-ink tracking-tight">
                Biya&apos;s{" "}
                <span className="italic text-chili group-hover:text-chili-dark transition-colors">
                  Kitchen
                </span>
              </span>
            </Link>

            <ul className="hidden lg:flex items-center gap-7">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.to === "/"} className={linkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="hidden md:flex items-center gap-3">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dishes..."
                  className="w-44 lg:w-52 bg-surface border border-line rounded-xl py-2.5 pl-10 pr-3 text-sm outline-none focus:border-chili/50 focus:ring-2 focus:ring-chili/15 transition"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-4.3-4.3m1.3-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </form>

              <button
                type="button"
                onClick={openCart}
                className="relative inline-flex items-center gap-2 bg-ink text-cream px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-ink-soft transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4.5 h-4.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13l-1.2 6h12.4M7 13l-.6-3m5.6 9a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z"
                  />
                </svg>
                Cart
                {count > 0 ? (
                  <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-chili text-white text-[11px] font-semibold flex items-center justify-center">
                    {count}
                  </span>
                ) : null}
              </button>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={openCart}
                className="relative p-2.5 rounded-xl border border-line bg-surface md:hidden"
                aria-label="Open cart"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13l-1.2 6h12.4M7 13l-.6-3m5.6 9a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z"
                  />
                </svg>
                {count > 0 ? (
                  <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-chili text-white text-[11px] font-semibold flex items-center justify-center">
                    {count}
                  </span>
                ) : null}
              </button>

              <button
                type="button"
                className="p-2.5 rounded-xl border border-line bg-surface text-ink"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {mobileOpen ? (
            <div className="lg:hidden border-t border-line bg-cream animate-fade-in">
              <div className="max-w-7xl mx-auto px-5 py-5 space-y-5">
                <form onSubmit={handleSearch} className="relative md:hidden">
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search dishes..."
                    className="w-full bg-surface border border-line rounded-xl py-3 pl-10 pr-3 text-sm outline-none focus:border-chili/50"
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.3-4.3m1.3-5.2a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </form>

                <ul className="flex flex-col gap-1">
                  {links.map((link) => (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.to === "/"}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `block px-3 py-3 rounded-xl text-base font-medium ${
                            isActive
                              ? "bg-cream-dark text-chili"
                              : "text-ink hover:bg-cream-dark"
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </nav>
      </header>
      {/* Spacer for fixed header */}
      <div className="h-[104px]" aria-hidden />
    </>
  );
};

export default Navbar;
