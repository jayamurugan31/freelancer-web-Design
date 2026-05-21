import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const navLinks = ["Home", "About", "Services", "Portfolio", "Testimonials", "Contact"];

const PF = "'Plus Jakarta Sans', sans-serif";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollTo("home")}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #7C3AED, #F97316)" }}
          >
            <span className="text-white" style={{ fontFamily: PF, fontSize: "0.9rem", fontWeight: 700 }}>M</span>
          </div>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.125rem",
              fontWeight: 600,
              color: isScrolled ? "#0D0D0D" : "#0D0D0D",
              letterSpacing: "-0.01em",
            }}
          >
            Malathi M.
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{ fontFamily: PF, fontSize: "0.875rem", color: "#4A4A4A", letterSpacing: "0.01em" }}
              className="hover:text-[#0D0D0D] transition-colors duration-200"
            >
              {link}
            </button>
          ))}
        </div>

        {/* Hire Me CTA */}
        <button
          onClick={() => scrollTo("Contact")}
          className="hidden md:flex items-center px-5 py-2.5 rounded-full text-white hover:opacity-90 transition-opacity"
          style={{
            fontFamily: PF,
            fontSize: "0.875rem",
            fontWeight: 600,
            background: "linear-gradient(135deg, #7C3AED, #F97316)",
          }}
        >
          Hire Me
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#0D0D0D]"
          onClick={() => setMobileOpen((p) => !p)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/98 backdrop-blur-xl border-t border-gray-100 px-6 pb-6 flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-left py-3 border-b border-gray-50 text-[#0D0D0D] hover:text-purple-600 transition-colors"
                style={{ fontFamily: PF, fontSize: "0.9375rem" }}
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => scrollTo("Contact")}
              className="mt-4 px-6 py-3 rounded-full text-white text-center"
              style={{ fontFamily: PF, fontSize: "0.9375rem", fontWeight: 600, background: "linear-gradient(135deg, #7C3AED, #F97316)" }}
            >
              Hire Me
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
