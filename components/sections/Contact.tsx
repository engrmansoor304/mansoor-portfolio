"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { sendEmail, ContactFormData } from "@/lib/emailjs";
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub,
  FaLinkedin, FaPaperPlane,
} from "react-icons/fa";
import { SiHuggingface } from "react-icons/si";

const CONTACT_INFO = [
  { icon: FaEnvelope, label: "Email", value: "engrmansoor304@gmail.com", href: "mailto:engrmansoor304@gmail.com" },
  { icon: FaPhone, label: "Phone", value: "+92 3274116012", href: "tel:+92 3274116012" },
  { icon: FaMapMarkerAlt, label: "Location", value: "Lahore, Pakistan", href: null },
];

const SOCIAL_LINKS = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com/engrmansoor304", color: "#6366f1" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/mansoor-ali-0b9080371/", color: "#0ea5e9" },
  { icon: SiHuggingface, label: "HuggingFace", href: "https://huggingface.co/Mansoorrr", color: "#f59e0b" },
];

const Contact = () => {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("loading");
    try {
      await sendEmail(form);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <SectionWrapper id="contact">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge="Contact"
          title="Let's"
          highlight="Connect"
          subtitle="Have a project in mind? Let's build something extraordinary together."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to build the future?
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Whether you need an AI solution, a data analytics dashboard, a web
                application, or a mobile app I&apos;m here to bring your vision to
                life with cutting-edge technology and precision engineering.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {CONTACT_INFO.map((info) => (
                <motion.div
                  key={info.label}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center flex-shrink-0">
                    <info.icon size={18} className="text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-mono">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-slate-200 hover:text-indigo-400 transition-colors text-sm"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-slate-200 text-sm">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center hover:border-white/25 transition-all duration-300"
                  style={{ color: s.color }}
                >
                  <s.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 border border-white/[0.08] space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm">Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm">Email *</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-slate-400 text-sm">Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="AI Project Collaboration"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-slate-400 text-sm">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <span className="animate-spin w-4 h-4 border-2 border-white/40 border-t-white rounded-full" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={14} />
                    Send Message
                  </>
                )}
              </motion.button>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 text-sm text-center"
                >
                  ✅ Message sent! I&apos;ll get back to you soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm text-center"
                >
                  ❌ Failed to send. Please email me directly at  engrmansoor304@gmail.com
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;