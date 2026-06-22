import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Cpu, Sparkles } from "lucide-react";
import PageWrapper from "../components/ui/PageWrapper";
import CTAButton from "../components/ui/CTAButton";
import GradientText, { SectionHeading } from "../components/ui/GradientText";
import StatsGrid from "../components/ui/StatsGrid";
import { portfolioData } from "../data/portfolioData";

const iconMap = { book: BookOpen, cpu: Cpu };

function GatewayCard({ gateway, index }) {
  const Icon = iconMap[gateway.icon] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ scale: 1.02 }}
      className="group relative"
    >
      <Link
        to={gateway.path}
        className={`glass-card glow-border glow-border-hover relative block h-full overflow-hidden rounded-2xl bg-gradient-to-br ${gateway.accent} p-8 transition-all duration-300`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 to-cyan-500/0 opacity-0 transition-opacity duration-300 group-hover:from-violet-500/5 group-hover:to-cyan-500/5 group-hover:opacity-100" />
        <div className="relative">
          <div className="mb-4 inline-flex rounded-xl border border-white/10 bg-white/5 p-3">
            <Icon className="text-violet-300" size={24} />
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-violet-400">
            {gateway.subtitle}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">{gateway.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{gateway.description}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition group-hover:gap-3">
            Explore <ArrowRight size={16} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Home() {
  const { featured } = portfolioData;

  return (
    <PageWrapper>
      <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="font-mono text-sm uppercase tracking-[0.25em] text-violet-400"
          >
            Developer · Educator · Builder
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.4 }}
            className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl"
          >
            <GradientText as="span">{portfolioData.name}</GradientText>
            <span className="mt-2 block text-white">{portfolioData.tagline}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.4 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg"
          >
            {portfolioData.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <CTAButton to="/contact">Start a Conversation</CTAButton>
            <CTAButton to="/about" variant="outline">
              My Story
            </CTAButton>
          </motion.div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Choose Your Path"
            title="Two Worlds. One Standard of Excellence."
            subtitle="Whether you're conquering the GED or building the next robotics breakthrough — every program is engineered for results."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {portfolioData.gateways.map((gateway, i) => (
              <GatewayCard key={gateway.path} gateway={gateway} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Impact" title="Numbers That Matter" />
          <StatsGrid stats={portfolioData.stats} />
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card glow-border overflow-hidden rounded-3xl p-8 md:p-12"
          >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <span className="inline-block rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-300">
                  {featured.badge}
                </span>
                <h3 className="mt-4 text-2xl font-bold text-white md:text-3xl">{featured.title}</h3>
                <p className="mt-3 text-slate-400">{featured.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <CTAButton to={featured.link} variant="outline">
                View Portfolio <ArrowRight size={16} className="ml-2 inline" />
              </CTAButton>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
