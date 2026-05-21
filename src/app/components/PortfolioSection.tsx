import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Play } from "lucide-react";

const PF = "'Plus Jakarta Sans', sans-serif";
const SF = "'Playfair Display', serif";

const categories = ["All", "Branding", "Social Media", "Video", "Logo"];

const projects = [
  {
    id: 1,
    title: "Luxe Perfume – Brand Identity",
    category: "Branding",
    tag: "Brand Identity",
    image: "https://images.unsplash.com/photo-1778058505526-c23c8e95ec21?fit=crop&w=900&q=85",
    wide: true,
    accent: "#7C3AED",
    description: "Complete brand identity for a luxury perfume label",
  },
  {
    id: 2,
    title: "Fashion Social Kit",
    category: "Social Media",
    tag: "Social Media",
    image: "https://images.unsplash.com/photo-1646446852987-9286f631b2b8?fit=crop&w=700&q=85",
    wide: false,
    accent: "#F97316",
    description: "Full content kit for a fashion brand",
  },
  {
    id: 3,
    title: "Minimal Grid Design",
    category: "Logo",
    tag: "Logo Design",
    image: "https://images.unsplash.com/photo-1776870467525-fe80f919d6ae?fit=crop&w=700&q=85",
    wide: false,
    accent: "#10B981",
    description: "Clean grid-based logo system",
  },
  {
    id: 4,
    title: "Instagram Reel – Lifestyle Creator",
    category: "Video",
    tag: "Reels Editing",
    image: "https://images.unsplash.com/photo-1759393851741-674ee71fb498?fit=crop&w=900&q=85",
    wide: true,
    isVideo: true,
    accent: "#EC4899",
    description: "Cinematic short-form reel for a lifestyle creator",
  },
  {
    id: 5,
    title: "Dark Product Campaign",
    category: "Branding",
    tag: "Visual Design",
    image: "https://images.unsplash.com/photo-1778058505620-6911582e5a9c?fit=crop&w=700&q=85",
    wide: false,
    accent: "#7C3AED",
    description: "Dramatic dark-themed product campaign",
  },
  {
    id: 6,
    title: "Instagram Brand Aesthetic",
    category: "Social Media",
    tag: "Instagram",
    image: "https://images.unsplash.com/photo-1689852501130-e89d9e54aa41?fit=crop&w=700&q=85",
    wide: false,
    accent: "#F97316",
    description: "Cohesive Instagram aesthetic and content strategy",
  },
];

export function PortfolioSection() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="py-24 lg:py-36" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span
            style={{
              fontFamily: PF,
              fontSize: "0.75rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase" as const,
              background: "linear-gradient(135deg, #A78BFA, #FB923C)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontWeight: 600,
              display: "block",
              marginBottom: "16px",
            }}
          >
            Selected Work
          </span>
          <h2
            style={{
              fontFamily: SF,
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            A Portfolio Built on{" "}
            <em style={{ fontStyle: "italic", color: "#A78BFA" }}>Creative Excellence</em>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex items-center justify-center gap-3 mb-12 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-5 py-2 rounded-full transition-all duration-200"
              style={{
                fontFamily: PF,
                fontSize: "0.875rem",
                fontWeight: 500,
                background: active === cat
                  ? "linear-gradient(135deg, #7C3AED, #F97316)"
                  : "rgba(255,255,255,0.06)",
                color: active === cat ? "#fff" : "rgba(255,255,255,0.55)",
                border: active === cat ? "none" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                  project.wide ? "md:col-span-2" : ""
                }`}
                style={{ aspectRatio: project.wide ? "16/9" : "4/5" }}
                whileHover={{ scale: 1.015 }}
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)`,
                  }}
                />

                {/* Hover reveal overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `${project.accent}22` }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  {/* Tag */}
                  <span
                    className="mb-3 w-fit"
                    style={{
                      fontFamily: PF,
                      fontSize: "0.7rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase" as const,
                      color: "#fff",
                      background: `${project.accent}CC`,
                      padding: "3px 12px",
                      borderRadius: "100px",
                      fontWeight: 600,
                    }}
                  >
                    {project.tag}
                  </span>
                  <h3
                    style={{
                      fontFamily: SF,
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      color: "#fff",
                      lineHeight: 1.3,
                      marginBottom: "6px",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      fontFamily: PF,
                      fontSize: "0.8125rem",
                      color: "rgba(255,255,255,0.75)",
                      lineHeight: 1.5,
                    }}
                  >
                    {project.description}
                  </p>
                </div>

                {/* Play icon for video */}
                {project.isVideo && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{
                        background: "rgba(255,255,255,0.2)",
                        backdropFilter: "blur(8px)",
                        border: "1px solid rgba(255,255,255,0.3)",
                      }}
                    >
                      <Play size={22} className="text-white ml-1" />
                    </div>
                  </div>
                )}

                {/* External link icon */}
                <div
                  className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255,255,255,0.25)",
                  }}
                >
                  <ExternalLink size={14} className="text-white" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <p style={{ fontFamily: PF, fontSize: "1rem", color: "rgba(255,255,255,0.45)", marginBottom: "20px" }}>
            These are just a few highlights — there's more where this came from.
          </p>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-full text-white inline-flex items-center gap-2"
            style={{
              fontFamily: PF,
              fontSize: "0.9375rem",
              fontWeight: 600,
              background: "linear-gradient(135deg, #7C3AED, #F97316)",
              boxShadow: "0 10px 40px rgba(124,58,237,0.3)",
            }}
          >
            Start a Project Together
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
