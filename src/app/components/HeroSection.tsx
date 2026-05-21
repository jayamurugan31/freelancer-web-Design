import { motion } from "motion/react";
import { ArrowRight, Instagram, Youtube, Dribbble } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1744686909657-b0675de77456?fit=crop&w=900&q=85";

const PF = "'Plus Jakarta Sans', sans-serif";
const SF = "'Playfair Display', serif";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] } },
};

const stats = [
  { value: "50+", label: "Projects" },
  { value: "3+", label: "Years Exp." },
  { value: "20+", label: "Clients" },
  { value: "100%", label: "Satisfaction" },
];

const socials = [
  { icon: Instagram, label: "Instagram", count: "5K+" },
  { icon: Youtube, label: "YouTube", count: "2K+" },
  { icon: Dribbble, label: "Dribbble", count: "1K+" },
];

export function HeroSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#FDFCFB" }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-20 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: "radial-gradient(circle, #7C3AED, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.05] pointer-events-none"
        style={{ background: "radial-gradient(circle, #F97316, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* LEFT */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-7"
        >
          {/* Available badge */}
          <motion.div variants={fadeUp}>
            <span
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border"
              style={{
                fontFamily: PF,
                fontSize: "0.8125rem",
                color: "#6B6B6B",
                background: "#FFF",
                borderColor: "#E8E3D8",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for new projects
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div variants={fadeUp}>
            <h1
              style={{
                fontFamily: SF,
                fontSize: "clamp(2.75rem, 5vw, 5.25rem)",
                fontWeight: 700,
                lineHeight: 1.08,
                color: "#0D0D0D",
                letterSpacing: "-0.025em",
              }}
            >
              Designs That Help{" "}
              <em
                style={{
                  fontStyle: "italic",
                  background: "linear-gradient(135deg, #7C3AED 30%, #F97316 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Brands
              </em>{" "}
              Stand Out.
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: PF,
              fontSize: "1.0625rem",
              color: "#7A7A7A",
              lineHeight: 1.75,
              maxWidth: "480px",
            }}
          >
            Graphic Designer &nbsp;·&nbsp; Social Media Creative &nbsp;·&nbsp; Short-Form Video Editor
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-1">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("portfolio")}
              className="px-8 py-4 rounded-full text-white"
              style={{
                fontFamily: PF,
                fontSize: "0.9375rem",
                fontWeight: 600,
                background: "#0D0D0D",
                boxShadow: "0 8px 30px rgba(0,0,0,0.18)",
              }}
            >
              View Portfolio
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("contact")}
              className="px-8 py-4 rounded-full border flex items-center gap-2"
              style={{
                fontFamily: PF,
                fontSize: "0.9375rem",
                fontWeight: 600,
                color: "#0D0D0D",
                borderColor: "#D4CEC5",
                background: "transparent",
              }}
            >
              Let's Work Together <ArrowRight size={16} />
            </motion.button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-8 pt-4 border-t"
            style={{ borderColor: "#EDE8DF" }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div
                  style={{
                    fontFamily: SF,
                    fontSize: "2rem",
                    fontWeight: 700,
                    color: "#0D0D0D",
                    lineHeight: 1.1,
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontFamily: PF,
                    fontSize: "0.75rem",
                    color: "#A8A29E",
                    marginTop: "2px",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Social tags */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 flex-wrap">
            {socials.map(({ icon: Icon, label, count }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl"
                style={{
                  fontFamily: PF,
                  fontSize: "0.8125rem",
                  background: "#F5F1EB",
                  color: "#555",
                }}
              >
                <Icon size={14} />
                <span>{label}</span>
                <span style={{ color: "#7C3AED", fontWeight: 600 }}>{count}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Main image card */}
          <div
            className="relative rounded-[2rem] overflow-hidden"
            style={{
              width: "min(460px, 100%)",
              aspectRatio: "4/5",
              boxShadow: "0 40px 80px rgba(0,0,0,0.14)",
            }}
          >
            <img
              src={HERO_IMG}
              alt="Malathi M. — Creative Designer & Video Editor"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 60%)" }}
            />
            {/* Name tag inside image */}
            <div
              className="absolute bottom-6 left-6 right-6 rounded-xl px-4 py-3"
              style={{
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.25)",
              }}
            >
              <div style={{ fontFamily: SF, fontSize: "1.125rem", fontWeight: 600, color: "#fff" }}>
                Malathi M.
              </div>
              <div style={{ fontFamily: PF, fontSize: "0.8125rem", color: "rgba(255,255,255,0.78)" }}>
                Graphic Designer & Video Editor
              </div>
            </div>
          </div>

          {/* Floating badge — years */}
          <motion.div
            className="absolute -left-6 top-1/3 rounded-2xl px-5 py-4"
            style={{
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(16px)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
              border: "1px solid rgba(255,255,255,0.8)",
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div style={{ fontFamily: SF, fontSize: "1.75rem", fontWeight: 700, color: "#0D0D0D", lineHeight: 1 }}>
              3+
            </div>
            <div style={{ fontFamily: PF, fontSize: "0.75rem", color: "#9CA3AF", marginTop: "4px" }}>
              Years Experience
            </div>
          </motion.div>

          {/* Floating badge — clients */}
          <motion.div
            className="absolute -right-4 top-1/2 rounded-2xl px-5 py-4"
            style={{
              background: "linear-gradient(135deg, #7C3AED, #F97316)",
              boxShadow: "0 20px 50px rgba(124,58,237,0.35)",
            }}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          >
            <div style={{ fontFamily: SF, fontSize: "1.75rem", fontWeight: 700, color: "#fff", lineHeight: 1 }}>
              20+
            </div>
            <div style={{ fontFamily: PF, fontSize: "0.75rem", color: "rgba(255,255,255,0.8)", marginTop: "4px" }}>
              Happy Clients
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div style={{ fontFamily: PF, fontSize: "0.75rem", color: "#B5AFA7", letterSpacing: "0.08em" }}>
          SCROLL
        </div>
        <div className="w-px h-8" style={{ background: "linear-gradient(to bottom, #B5AFA7, transparent)" }} />
      </motion.div>
    </section>
  );
}
