import { motion } from "framer-motion";
import PageWrapper from "../components/ui/PageWrapper";
import GradientText, { SectionHeading } from "../components/ui/GradientText";
import CTAButton from "../components/ui/CTAButton";
import { portfolioData } from "../data/portfolioData";

export default function About() {
  return (
    <PageWrapper>
      <section className="px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-mono text-sm uppercase tracking-[0.2em] text-violet-400"
          >
            About Me
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Educator. Engineer.{" "}
            <GradientText as="span">Creator.</GradientText>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400"
          >
            I don&apos;t separate teaching from building. Every curriculum I design is tested in
            production. Every app I ship informs how I teach. That loop is what makes the work
            exceptional.
          </motion.p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="The Journey" title="Story Timeline" align="left" />
          <div className="relative space-y-0">
            <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/30 to-transparent md:left-8 md:block" />
            {portfolioData.timeline.map((item, i) => (
              <motion.div
                key={item.year + item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className={`relative flex flex-col gap-6 pb-12 md:flex-row ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden w-16 shrink-0 md:block">
                  <div className="relative z-10 ml-6 h-3 w-3 rounded-full border-2 border-violet-400 bg-[#0a0a0f] md:ml-14" />
                </div>
                <div className="glass-card glow-border flex-1 rounded-2xl p-8">
                  <span className="font-mono text-sm text-violet-400">{item.year}</span>
                  <h3 className="mt-2 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-cyan-300/80">{item.org}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{item.description}</p>
                </div>
                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Credentials" title="Accreditations & Milestones" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioData.credentials.map((cred, i) => (
              <motion.div
                key={cred.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass-card rounded-2xl border border-violet-500/10 p-6 text-center"
              >
                <p className="text-lg font-bold text-white">{cred.value}</p>
                <p className="mt-2 text-xs text-slate-500">{cred.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Gallery"
            title="Moments That Define the Work"
            subtitle="Swap these placeholders with your teaching, speaking, and engineering photos."
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {portfolioData.gallery.map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 ${
                  i === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <div
                  className={`flex items-center justify-center bg-gradient-to-br from-violet-900/40 to-slate-900/60 ${
                    i === 0 ? "aspect-square md:aspect-auto md:min-h-[320px]" : "aspect-square"
                  }`}
                >
                  <span className="font-mono text-sm text-slate-500 transition group-hover:text-violet-300">
                    {photo.placeholder}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                  <p className="text-sm text-white">{photo.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-slate-400">Want to collaborate or join a program?</p>
          <div className="mt-6">
            <CTAButton to="/contact">Get in Touch</CTAButton>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
