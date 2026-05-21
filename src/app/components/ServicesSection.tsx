import { motion } from "motion/react";
import { Layers, Image, Instagram, Clapperboard, Video, Palette } from "lucide-react";

const PF = "'Plus Jakarta Sans', sans-serif";
const SF = "'Playfair Display', serif";

const services = [
  {
    icon: Layers,
    title: "Logo Design",
    desc: "Distinctive, timeless logos that capture your brand's essence and make an instant impression across every touchpoint.",
    accent: "#7C3AED",
    tag: "Identity",
  },
  {
    icon: Image,
    title: "Social Media Posters",
    desc: "Eye-catching static designs optimised for Instagram, Facebook, and LinkedIn — built to stop the scroll and drive engagement.",
    accent: "#F97316",
    tag: "Content",
  },
  {
    icon: Instagram,
    title: "Instagram Branding",
    desc: "Cohesive feed aesthetics, highlight covers, and content templates that build a strong, recognisable Instagram presence.",
    accent: "#EC4899",
    tag: "Social",
  },
  {
    icon: Clapperboard,
    title: "Reels Editing",
    desc: "Cinematic, viral-ready Instagram Reels with seamless transitions, on-trend effects, and compelling storytelling.",
    accent: "#7C3AED",
    tag: "Video",
  },
  {
    icon: Video,
    title: "Short-Form Video Editing",
    desc: "High-retention, shareable edits for YouTube Shorts, Instagram Reels & TikTok — crafted to maximise views and watch time.",
    accent: "#F97316",
    tag: "Video",
  },
  {
    icon: Palette,
    title: "Brand Identity Design",
    desc: "Complete brand systems — colour palettes, typography, guidelines, and assets that give your business a premium, unified look.",
    accent: "#10B981",
    tag: "Branding",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-36" style={{ background: "#fff" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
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
            What I Offer
          </span>
          <h2
            style={{
              fontFamily: SF,
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 700,
              color: "#0D0D0D",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            Premium Creative Services Tailored for{" "}
            <em style={{ fontStyle: "italic", color: "#7C3AED" }}>Modern Brands</em>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                whileHover={{ y: -6, boxShadow: "0 30px 70px rgba(0,0,0,0.1)" }}
                className="group relative flex flex-col gap-5 p-7 rounded-2xl cursor-pointer"
                style={{
                  background: "#FDFCFB",
                  border: "1px solid #EDE8DF",
                  transition: "box-shadow 0.3s ease",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                }}
              >
                {/* Tag */}
                <span
                  className="absolute top-6 right-6"
                  style={{
                    fontFamily: PF,
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase" as const,
                    color: service.accent,
                    background: `${service.accent}14`,
                    padding: "3px 10px",
                    borderRadius: "100px",
                    fontWeight: 600,
                  }}
                >
                  {service.tag}
                </span>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: `${service.accent}14` }}
                >
                  <Icon size={22} style={{ color: service.accent }} />
                </div>

                {/* Content */}
                <div>
                  <h3
                    style={{
                      fontFamily: SF,
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      color: "#0D0D0D",
                      marginBottom: "10px",
                      lineHeight: 1.3,
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: PF,
                      fontSize: "0.9rem",
                      color: "#7A7A7A",
                      lineHeight: 1.75,
                    }}
                  >
                    {service.desc}
                  </p>
                </div>

                {/* Hover gradient line at bottom */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(to right, ${service.accent}, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p style={{ fontFamily: PF, fontSize: "1rem", color: "#7A7A7A", marginBottom: "20px" }}>
            Don't see exactly what you need? I'm open to custom projects.
          </p>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-full border-2 inline-flex items-center gap-2"
            style={{
              fontFamily: PF,
              fontSize: "0.9375rem",
              fontWeight: 600,
              color: "#7C3AED",
              borderColor: "#7C3AED",
              background: "transparent",
            }}
          >
            Let's Discuss Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
