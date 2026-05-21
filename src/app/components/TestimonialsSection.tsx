import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const PF = "'Plus Jakarta Sans', sans-serif";
const SF = "'Playfair Display', serif";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Fashion Brand Owner",
    text: "Malathi transformed our brand identity completely. Her designs speak the language of luxury — every poster, every reel, every piece of content she creates is absolutely exceptional. Our Instagram engagement went up by 3x!",
    rating: 5,
    location: "Mumbai, India",
    initial: "P",
    accent: "#7C3AED",
  },
  {
    name: "Rahul Krishnan",
    role: "Tech Startup Founder",
    text: "The Instagram creatives she designed for our product launch went viral with over 100K+ views in the first week. She has an incredible eye for what works on social media. I highly recommend Malathi for anyone serious about their brand.",
    rating: 5,
    location: "Bangalore, India",
    initial: "R",
    accent: "#F97316",
  },
  {
    name: "Sneha Patel",
    role: "Content Creator & Influencer",
    text: "Best reels editor I've worked with, period. Malathi understands the nuances of short-form content — the pacing, the transitions, the hook. She always delivers on time and always exceeds expectations. She's become an essential part of my content team.",
    rating: 5,
    location: "Delhi, India",
    initial: "S",
    accent: "#EC4899",
  },
  {
    name: "Arun Menon",
    role: "Restaurant & Café Owner",
    text: "We needed a complete rebrand for our café and Malathi delivered beyond our imagination. Our new logo, menu designs, and social media look premium and consistent. Multiple customers have complimented our brand aesthetics!",
    rating: 5,
    location: "Chennai, India",
    initial: "A",
    accent: "#10B981",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 lg:py-36" style={{ background: "#FAF7F2" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            style={{
              fontFamily: PF,
              fontSize: "0.75rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase" as const,
              background: "linear-gradient(135deg, #7C3AED, #F97316)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontWeight: 600,
              display: "block",
              marginBottom: "16px",
            }}
          >
            Client Love
          </span>
          <h2
            style={{
              fontFamily: SF,
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 700,
              color: "#0D0D0D",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              maxWidth: "540px",
              margin: "0 auto",
            }}
          >
            Trusted by Brands,{" "}
            <em style={{ fontStyle: "italic", color: "#7C3AED" }}>Loved by Creators</em>
          </h2>
          <p
            style={{
              fontFamily: PF,
              fontSize: "1rem",
              color: "#7A7A7A",
              marginTop: "16px",
              lineHeight: 1.75,
            }}
          >
            Don't take my word for it — here's what my clients say.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative flex flex-col gap-6 p-8 rounded-2xl"
              style={{
                background: "#fff",
                border: "1px solid #EDE8DF",
                boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
                transition: "box-shadow 0.3s ease",
              }}
            >
              {/* Quote icon */}
              <Quote
                size={32}
                style={{
                  color: t.accent,
                  opacity: 0.2,
                  position: "absolute",
                  top: "24px",
                  right: "28px",
                }}
              />

              {/* Stars */}
              <div className="flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} style={{ color: "#F59E0B", fill: "#F59E0B" }} />
                ))}
              </div>

              {/* Review text */}
              <p
                style={{
                  fontFamily: PF,
                  fontSize: "0.9375rem",
                  color: "#4A4A4A",
                  lineHeight: 1.85,
                  fontStyle: "italic",
                }}
              >
                "{t.text}"
              </p>

              {/* Divider */}
              <div
                className="h-px w-full"
                style={{ background: "linear-gradient(to right, #EDE8DF, transparent)" }}
              />

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: `${t.accent}18` }}
                >
                  <span
                    style={{
                      fontFamily: SF,
                      fontSize: "1.125rem",
                      fontWeight: 700,
                      color: t.accent,
                    }}
                  >
                    {t.initial}
                  </span>
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: PF,
                      fontSize: "0.9375rem",
                      fontWeight: 600,
                      color: "#0D0D0D",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontFamily: PF,
                      fontSize: "0.8125rem",
                      color: "#9CA3AF",
                    }}
                  >
                    {t.role} · {t.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-10"
        >
          {[
            { val: "50+", label: "Projects Completed" },
            { val: "20+", label: "Happy Clients" },
            { val: "100%", label: "5-Star Reviews" },
            { val: "3+", label: "Years Experience" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                style={{
                  fontFamily: SF,
                  fontSize: "2.5rem",
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #7C3AED, #F97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1,
                }}
              >
                {stat.val}
              </div>
              <div
                style={{
                  fontFamily: PF,
                  fontSize: "0.875rem",
                  color: "#9CA3AF",
                  marginTop: "6px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
