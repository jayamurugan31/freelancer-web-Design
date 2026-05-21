import { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, Instagram, Mail, ArrowRight, CheckCircle2, Send } from "lucide-react";

const PF = "'Plus Jakarta Sans', sans-serif";
const SF = "'Playfair Display', serif";

const contactMethods = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with me directly",
    href: "https://wa.me/917890000000",
    accent: "#25D366",
    bg: "#25D36614",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@malathi.designs",
    href: "https://instagram.com/malathi.designs",
    accent: "#E1306C",
    bg: "#E1306C14",
  },
  {
    icon: Mail,
    label: "Email",
    value: "malathi@design.studio",
    href: "mailto:malathi@design.studio",
    accent: "#7C3AED",
    bg: "#7C3AED14",
  },
];

const projectTypes = [
  "Logo Design",
  "Social Media Design",
  "Instagram Branding",
  "Reels / Video Editing",
  "Brand Identity",
  "Other",
];

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", projectType: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", projectType: "", message: "" });
  };

  const inputStyle = {
    fontFamily: PF,
    fontSize: "0.9375rem",
    color: "#0D0D0D",
    background: "#FAF7F2",
    border: "1px solid #EDE8DF",
    borderRadius: "12px",
    padding: "14px 18px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" className="py-24 lg:py-36" style={{ background: "#fff" }}>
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
            Get In Touch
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
            Ready to Build Something{" "}
            <em style={{ fontStyle: "italic", color: "#7C3AED" }}>Extraordinary?</em>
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
            Let's turn your brand vision into stunning visual reality. I'm just a message away.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div>
              <h3
                style={{
                  fontFamily: SF,
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "#0D0D0D",
                  marginBottom: "12px",
                }}
              >
                Let's collaborate
              </h3>
              <p style={{ fontFamily: PF, fontSize: "0.9375rem", color: "#6B6B6B", lineHeight: 1.8 }}>
                Whether you're a startup, a brand, or a solo creator — I'd love to hear about your
                project. I typically respond within 24 hours.
              </p>
            </div>

            {/* Contact methods */}
            <div className="flex flex-col gap-4">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <motion.a
                    key={method.label}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 p-4 rounded-xl group"
                    style={{
                      background: method.bg,
                      border: `1px solid ${method.accent}22`,
                      textDecoration: "none",
                    }}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: method.accent }}
                    >
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <div style={{ fontFamily: PF, fontSize: "0.8125rem", color: "#9CA3AF" }}>
                        {method.label}
                      </div>
                      <div style={{ fontFamily: PF, fontSize: "0.9375rem", fontWeight: 600, color: "#0D0D0D" }}>
                        {method.value}
                      </div>
                    </div>
                    <ArrowRight
                      size={16}
                      style={{ color: method.accent, marginLeft: "auto" }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* Availability note */}
            <div
              className="rounded-2xl p-6"
              style={{
                background: "linear-gradient(135deg, #7C3AED12, #F9731612)",
                border: "1px solid #EDE8DF",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span style={{ fontFamily: PF, fontSize: "0.875rem", fontWeight: 600, color: "#0D0D0D" }}>
                  Currently Available
                </span>
              </div>
              <p style={{ fontFamily: PF, fontSize: "0.8125rem", color: "#6B6B6B", lineHeight: 1.7 }}>
                I'm open to freelance projects and long-term collaborations. Typical turnaround is
                3–7 days depending on project scope.
              </p>
            </div>
          </motion.div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center gap-4 py-20"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #F97316)" }}
                >
                  <CheckCircle2 size={28} className="text-white" />
                </div>
                <h3 style={{ fontFamily: SF, fontSize: "1.75rem", fontWeight: 700, color: "#0D0D0D" }}>
                  Message Sent!
                </h3>
                <p style={{ fontFamily: PF, fontSize: "1rem", color: "#6B6B6B", textAlign: "center" }}>
                  Thank you for reaching out. I'll get back to you within 24 hours. ✨
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      style={{ fontFamily: PF, fontSize: "0.8125rem", color: "#555", display: "block", marginBottom: "8px", fontWeight: 500 }}
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priya Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
                      onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
                    />
                  </div>
                  <div>
                    <label
                      style={{ fontFamily: PF, fontSize: "0.8125rem", color: "#555", display: "block", marginBottom: "8px", fontWeight: 500 }}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
                      onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
                    />
                  </div>
                </div>

                <div>
                  <label
                    style={{ fontFamily: PF, fontSize: "0.8125rem", color: "#555", display: "block", marginBottom: "8px", fontWeight: 500 }}
                  >
                    Project Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm({ ...form, projectType: type })}
                        className="px-4 py-2 rounded-full transition-all duration-200"
                        style={{
                          fontFamily: PF,
                          fontSize: "0.8125rem",
                          fontWeight: form.projectType === type ? 600 : 400,
                          background: form.projectType === type
                            ? "linear-gradient(135deg, #7C3AED, #F97316)"
                            : "#FAF7F2",
                          color: form.projectType === type ? "#fff" : "#555",
                          border: form.projectType === type ? "none" : "1px solid #EDE8DF",
                        }}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    style={{ fontFamily: PF, fontSize: "0.8125rem", color: "#555", display: "block", marginBottom: "8px", fontWeight: 500 }}
                  >
                    Tell Me About Your Project *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your project, goals, timeline, and any specific requirements..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: "none" as const }}
                    onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
                    onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-3 py-4 rounded-full text-white"
                  style={{
                    fontFamily: PF,
                    fontSize: "1rem",
                    fontWeight: 600,
                    background: "linear-gradient(135deg, #7C3AED, #F97316)",
                    boxShadow: "0 14px 40px rgba(124,58,237,0.3)",
                  }}
                >
                  <Send size={18} />
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
