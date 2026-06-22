import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { GithubIcon, FacebookIcon, TelegramIcon } from "../components/ui/SocialIcons";
import PageWrapper from "../components/ui/PageWrapper";
import GradientText from "../components/ui/GradientText";
import { portfolioData } from "../data/portfolioData";

function AnimatedField({ label, id, children }) {
  return (
    <div className="group">
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20";

export default function Contact() {
  const [inquiry, setInquiry] = useState(portfolioData.contactOptions[0].value);
  const [submitted, setSubmitted] = useState(false);

  const selected = portfolioData.contactOptions.find((o) => o.value === inquiry);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageWrapper>
      <section className="px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center md:text-left">
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-violet-400">Contact</p>
            <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Let&apos;s <GradientText as="span">Connect</GradientText>
            </h1>
            <p className="mt-4 max-w-xl text-slate-400">
              Whether it&apos;s GED prep, robotics training, or a software collaboration — tell me
              what you&apos;re building and I&apos;ll respond with a clear next step.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              <div className="glass-card rounded-2xl p-8">
                <h2 className="text-lg font-semibold text-white">Direct Contact</h2>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-center gap-3 text-sm text-slate-400">
                    <Mail size={18} className="text-violet-400" />
                    <a href={`mailto:${portfolioData.email}`} className="hover:text-white">
                      {portfolioData.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-400">
                    <Phone size={18} className="text-violet-400" />
                    <span>+959 782 305 088</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-400">
                    <MapPin size={18} className="text-violet-400" />
                    <span> Mandalay, Myanmar</span>
                  </li>
                </ul>
              </div>

              <div className="glass-card rounded-2xl p-8">
                <h2 className="text-lg font-semibold text-white">Social</h2>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={portfolioData.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:border-violet-400/40 hover:text-white"
                  >
                    <FacebookIcon size={18} /> Facebook
                  </a>
                  <a
                    href={portfolioData.social.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:border-violet-400/40 hover:text-white"
                  >
                    <GithubIcon size={18} /> GitHub
                  </a>
                  <a
                    href={portfolioData.social.telegram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:border-violet-400/40 hover:text-white"
                  >
                    <TelegramIcon size={18} /> Telegram
                  </a>
                </div>
              </div>

              <div className="inline-flex items-center gap-3 rounded-xl border border-teal-500/20 bg-teal-500/10 px-4 py-3">
                <Clock size={18} className="text-teal-400" />
                <span className="text-sm text-teal-200">
                  Typical response time: <strong>&lt; 24 hours</strong>
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
            >
              {submitted ? (
                <div className="glass-card flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl p-10 text-center">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="rounded-full border border-teal-400/30 bg-teal-500/10 p-4"
                  >
                    <Send className="text-teal-400" size={28} />
                  </motion.div>
                  <h3 className="mt-6 text-xl font-bold text-white">Message Received</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Thanks for reaching out. Expect a reply within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card space-y-5 rounded-2xl p-8">
                  <AnimatedField label="Name" id="name">
                    <input id="name" name="name" type="text" required className={inputClass} placeholder="Your name" />
                  </AnimatedField>

                  <AnimatedField label="Email" id="email">
                    <input id="email" name="email" type="email" required className={inputClass} placeholder="you@email.com" />
                  </AnimatedField>

                  <AnimatedField label="I am looking for..." id="inquiry">
                    <select
                      id="inquiry"
                      name="inquiry"
                      value={inquiry}
                      onChange={(e) => setInquiry(e.target.value)}
                      className={`${inputClass} cursor-pointer`}
                    >
                      {portfolioData.contactOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-slate-900">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </AnimatedField>

                  <motion.div
                    key={inquiry}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <AnimatedField label={selected?.subLabel} id="details">
                      <textarea
                        id="details"
                        name="details"
                        rows={4}
                        required
                        className={`${inputClass} resize-none`}
                        placeholder={selected?.placeholder}
                      />
                    </AnimatedField>
                  </motion.div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20"
                  >
                    Send Message <Send size={16} />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
