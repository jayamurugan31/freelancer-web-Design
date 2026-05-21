import { motion } from "motion/react";
import { Instagram, Youtube, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

const PF = "'Plus Jakarta Sans', sans-serif";
const SF = "'Playfair Display', serif";

const links = {
  Navigate: ["Home", "About", "Services", "Portfolio", "Testimonials", "Contact"],
  Services: [
    "Logo Design",
    "Social Media Posters",
    "Instagram Branding",
    "Reels Editing",
    "Brand Identity",
  ],
};

const socials = [
  { icon: Instagram, href: "https://instagram.com/malathi.designs", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: MessageCircle, href: "https://wa.me/917890000000", label: "WhatsApp" },
  { icon: Mail, href: "mailto:malathi@design.studio", label: "Email" },
];

export function FooterSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{ background: "#0D0D0D" }}>
      {/* CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="border-b"
        style={{ borderColor: "rgba(255,255,255,0.07)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              style={{
                fontFamily: SF,
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 700,
                color: "#fff",
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
              }}
            >
              Ready to elevate your brand?{" "}
              <em style={{ fontStyle: "italic", color: "#A78BFA" }}>Let's create.</em>
            </h2>
            <p style={{ fontFamily: PF, fontSize: "1rem", color: "rgba(255,255,255,0.45)", marginTop: "10px" }}>
              I'm available for freelance projects — no project is too big or too small.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo("contact")}
            className="px-8 py-4 rounded-full text-white flex-shrink-0 flex items-center gap-2"
            style={{
              fontFamily: PF,
              fontSize: "0.9375rem",
              fontWeight: 600,
              background: "linear-gradient(135deg, #7C3AED, #F97316)",
              boxShadow: "0 10px 40px rgba(124,58,237,0.4)",
            }}
          >
            Start a Project <ArrowUpRight size={16} />
          </motion.button>
        </div>
      </motion.div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="md:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #7C3AED, #F97316)" }}
              >
                <span className="text-white" style={{ fontFamily: SF, fontSize: "1rem", fontWeight: 700 }}>M</span>
              </div>
              <span style={{ fontFamily: SF, fontSize: "1.25rem", fontWeight: 600, color: "#fff", letterSpacing: "-0.01em" }}>
                Malathi M.
              </span>
            </div>
            <p style={{ fontFamily: PF, fontSize: "0.9rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.85, maxWidth: "340px" }}>
              Graphic Designer & Video Editor crafting premium visual identities and scroll-stopping
              content for brands and creators across India.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-8">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  aria-label={label}
                >
                  <Icon size={17} style={{ color: "rgba(255,255,255,0.65)" }} />
                </motion.a>
              ))}
            </div>

            {/* Contact details */}
            <div className="mt-8 flex flex-col gap-2">
              <a
                href="mailto:malathi@design.studio"
                style={{ fontFamily: PF, fontSize: "0.875rem", color: "rgba(255,255,255,0.45)", textDecoration: "none" }}
                className="hover:text-white transition-colors"
              >
                malathi@design.studio
              </a>
              <a
                href="https://wa.me/917890000000"
                style={{ fontFamily: PF, fontSize: "0.875rem", color: "rgba(255,255,255,0.45)", textDecoration: "none" }}
                className="hover:text-white transition-colors"
              >
                +91 78900 00000
              </a>
              <span style={{ fontFamily: PF, fontSize: "0.875rem", color: "rgba(255,255,255,0.45)" }}>
                India · Available Worldwide
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4
                style={{
                  fontFamily: PF,
                  fontSize: "0.8125rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase" as const,
                  color: "rgba(255,255,255,0.3)",
                  marginBottom: "20px",
                  fontWeight: 600,
                }}
              >
                {title}
              </h4>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollTo(item.split(" ")[0])}
                      style={{
                        fontFamily: PF,
                        fontSize: "0.9rem",
                        color: "rgba(255,255,255,0.5)",
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        textAlign: "left" as const,
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.07)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p style={{ fontFamily: PF, fontSize: "0.8125rem", color: "rgba(255,255,255,0.3)" }}>
            © 2026 Malathi M. All rights reserved.
          </p>
          <p style={{ fontFamily: PF, fontSize: "0.8125rem", color: "rgba(255,255,255,0.3)" }}>
            Crafted with care in India · Graphic Design & Video Editing
          </p>
        </div>
      </div>
    </footer>
  );
}
