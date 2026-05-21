import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const ABOUT_IMG =
  "https://images.unsplash.com/photo-1621606453029-5656bd7fa6c1?fit=crop&w=900&q=85";

const PF = "'Plus Jakarta Sans', sans-serif";
const SF = "'Playfair Display', serif";

const skills = [
  "Logo Design",
  "Reels Editing",
  "Brand Identity",
  "Social Media Creatives",
  "Instagram Branding",
  "Short-form Video",
  "Typography Design",
  "UI Visual Design",
];

const highlights = [
  { val: "50+", desc: "Successful Projects Delivered" },
  { val: "20+", desc: "Brands Transformed" },
  { val: "3+", desc: "Years of Creative Excellence" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 lg:py-36"
      style={{ background: "#FAF7F2" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative order-2 lg:order-1"
        >
          <div
            className="relative rounded-[2rem] overflow-hidden"
            style={{ aspectRatio: "4/5", boxShadow: "0 30px 70px rgba(0,0,0,0.1)" }}
          >
            <img
              src={ABOUT_IMG}
              alt="Creative workspace"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Stats overlay cards */}
          <div className="absolute -bottom-6 -right-4 lg:right-[-2rem] flex flex-col gap-3">
            {highlights.map((h) => (
              <motion.div
                key={h.val}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="rounded-xl px-5 py-3 flex items-center gap-3"
                style={{
                  background: "rgba(255,255,255,0.95)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  border: "1px solid rgba(255,255,255,0.8)",
                }}
              >
                <span
                  style={{
                    fontFamily: SF,
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    background: "linear-gradient(135deg, #7C3AED, #F97316)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {h.val}
                </span>
                <span style={{ fontFamily: PF, fontSize: "0.8125rem", color: "#6B6B6B", maxWidth: "120px", lineHeight: 1.3 }}>
                  {h.desc}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Decorative shape */}
          <div
            className="absolute -top-8 -left-8 w-48 h-48 rounded-full -z-10 opacity-30"
            style={{ background: "linear-gradient(135deg, #7C3AED20, #F9731620)" }}
          />
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
          className="order-1 lg:order-2 flex flex-col gap-8"
        >
          {/* Section label */}
          <div>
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
              }}
            >
              About Me
            </span>
          </div>

          <h2
            style={{
              fontFamily: SF,
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 700,
              color: "#0D0D0D",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            A Creative Mind Behind{" "}
            <em style={{ fontStyle: "italic", color: "#7C3AED" }}>Scroll-Stopping</em> Visuals
          </h2>

          <p
            style={{
              fontFamily: PF,
              fontSize: "1rem",
              color: "#6B6B6B",
              lineHeight: 1.85,
            }}
          >
            Hi! I'm Malathi M., a passionate Graphic Designer and Short-Form Video Editor from India.
            With 3+ years of experience working with brands, startups, and content creators, I
            craft visuals that don't just look beautiful — they drive real results.
          </p>
          <p
            style={{
              fontFamily: PF,
              fontSize: "1rem",
              color: "#6B6B6B",
              lineHeight: 1.85,
            }}
          >
            From scroll-stopping Instagram posts to cinematic reels and complete brand identities,
            I bring your creative vision to life with precision and a personal touch that sets your
            brand apart in today's competitive digital landscape.
          </p>

          {/* Skills grid */}
          <div>
            <div
              style={{ fontFamily: PF, fontSize: "0.875rem", color: "#0D0D0D", fontWeight: 600, marginBottom: "14px" }}
            >
              Core Skills
            </div>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <motion.div
                  key={skill}
                  whileHover={{ scale: 1.04 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{
                    background: "#fff",
                    border: "1px solid #EDE8DF",
                    fontFamily: PF,
                    fontSize: "0.8125rem",
                    color: "#333",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  }}
                >
                  <CheckCircle2 size={13} style={{ color: "#7C3AED" }} />
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="pt-2 flex gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-7 py-3.5 rounded-full text-white"
              style={{
                fontFamily: PF,
                fontSize: "0.9375rem",
                fontWeight: 600,
                background: "linear-gradient(135deg, #7C3AED, #F97316)",
                boxShadow: "0 10px 30px rgba(124,58,237,0.25)",
              }}
            >
              Let's Collaborate
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.03 }}
              href="#portfolio"
              onClick={(e) => { e.preventDefault(); document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" }); }}
              className="px-7 py-3.5 rounded-full border flex items-center gap-2"
              style={{
                fontFamily: PF,
                fontSize: "0.9375rem",
                fontWeight: 500,
                color: "#0D0D0D",
                borderColor: "#D4CEC5",
              }}
            >
              See My Work
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
