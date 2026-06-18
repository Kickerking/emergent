import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { CTALink } from "@/components/common/Buttons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const { lang, setLang } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname, location.hash]);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          scrolled || mobileOpen
            ? "glass border-b border-sand/5 py-3"
            : "bg-transparent py-5"
        }`}
        data-testid="main-navbar"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="lux-container flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-3" data-testid="nav-logo">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 font-serif text-lg text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
              AJ
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-serif text-lg tracking-wide text-sand">Abdulla Jabir</span>
              <span className="text-[0.6rem] uppercase tracking-[0.28em] text-mist">
                Entrepreneur · Maldives
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
              >
                <NavLink
                  to={item.to}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={({ isActive }) =>
                    `flex items-center gap-1 text-[0.72rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                      isActive ? "text-gold" : "text-sand/80 hover:text-gold"
                    }`
                  }
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3 w-3 opacity-60" />}
                </NavLink>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Language toggle */}
            <div className="hidden md:flex items-center rounded-full border border-sand/15 text-[0.65rem] uppercase tracking-widest">
              <button
                onClick={() => setLang("en")}
                data-testid="lang-en"
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  lang === "en" ? "bg-gold text-ink" : "text-mist hover:text-sand"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("dv")}
                data-testid="lang-dv"
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  lang === "dv" ? "bg-gold text-ink" : "text-mist hover:text-sand"
                }`}
              >
                ދ
              </button>
            </div>

            <div className="hidden lg:block">
              <CTALink to="/contact" variant="outline" arrow={false} data-testid="nav-contact-cta">
                Get in Touch
              </CTALink>
            </div>

            <button
              className="lg:hidden flex h-10 w-10 items-center justify-center text-sand"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              data-testid="mobile-menu-toggle"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="absolute left-0 right-0 top-full hidden lg:block"
              onMouseEnter={() => setOpenMenu(openMenu)}
            >
              <div className="lux-container pt-3">
                {NAV.filter((n) => n.label === openMenu && n.children).map((item) => (
                  <div
                    key={item.label}
                    className="glass rounded-sm border border-sand/10 p-6 shadow-2xl"
                    data-testid={`megamenu-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="grid grid-cols-2 gap-x-10 gap-y-1 max-w-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to}
                          className="group flex items-center justify-between border-b border-sand/5 py-3 text-sm text-sand/80 hover:text-gold transition-colors"
                        >
                          {child.label}
                          <span className="opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 text-gold">
                            →
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink/98 backdrop-blur-xl pt-24 lg:hidden overflow-y-auto"
            data-testid="mobile-menu"
          >
            <nav className="lux-container flex flex-col pb-16" aria-label="Mobile">
              <Link
                to="/"
                className="border-b border-sand/10 py-4 font-serif text-2xl text-sand"
              >
                Home
              </Link>
              {NAV.map((item) => (
                <div key={item.label} className="border-b border-sand/10">
                  <button
                    onClick={() =>
                      setMobileSection(mobileSection === item.label ? null : item.label)
                    }
                    className="flex w-full items-center justify-between py-4 font-serif text-2xl text-sand"
                    data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-5 w-5 text-gold transition-transform ${
                        mobileSection === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileSection === item.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-1 pb-4 pl-1">
                          <Link to={item.to} className="py-2 text-sm uppercase tracking-widest text-gold">
                            View all
                          </Link>
                          {item.children?.map((child) => (
                            <Link
                              key={child.label}
                              to={child.to}
                              className="py-2 text-base text-mist hover:text-sand"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <div className="mt-8">
                <CTALink to="/contact" variant="gold">
                  Get in Touch
                </CTALink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
