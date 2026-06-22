import { motion } from "framer-motion";
import { Award, CheckCircle2, GraduationCap } from "lucide-react";
import PageWrapper from "../components/ui/PageWrapper";
import CTAButton from "../components/ui/CTAButton";
import { SectionHeading } from "../components/ui/GradientText";
import { portfolioData } from "../data/portfolioData";

const offeringIcons = [GraduationCap, Award, CheckCircle2];

function ResultCard({ result, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.35 }}
      whileHover={{ scale: 1.02 }}
      className="glass-card glow-border group break-inside-avoid overflow-hidden rounded-2xl"
    >
      <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-violet-900/30 to-slate-900/50">
        <div className="text-center transition-transform duration-300 group-hover:scale-105">
          <p className="font-mono text-xs uppercase tracking-widest text-violet-400">Score Report</p>
          <p className="mt-2 text-4xl font-bold text-white">{result.score}</p>
          <p className="mt-1 text-sm text-slate-400">{result.subject}</p>
        </div>
      </div>
      <div className="p-5">
        <p className="font-semibold text-white">{result.student}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">&ldquo;{result.quote}&rdquo;</p>
      </div>
    </motion.article>
  );
}

export default function Ged() {
  return (
    <PageWrapper>
      <section className="px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-7xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-mono text-sm uppercase tracking-[0.2em] text-violet-400"
          >
            GED Preparation
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Ace Your GED Exams with{" "}
            <span className="gradient-text">Strategic Prep</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-400"
          >
            Intensive, results-driven instruction built on shortcut logic, rigorous mock systems,
            and a 94% first-attempt pass rate.
          </motion.p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="The Program" title="What You Get" align="left" />
          <div className="grid gap-6 md:grid-cols-3">
            {portfolioData.gedOfferings.map((offering, i) => {
              const Icon = offeringIcons[i] || CheckCircle2;
              return (
                <motion.div
                  key={offering.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card glow-border rounded-2xl p-8"
                >
                  <div className="mb-4 inline-flex rounded-xl border border-white/10 bg-violet-500/10 p-3">
                    <Icon className="text-violet-300" size={22} />
                  </div>
                  <h3 className="text-xl font-bold text-white">{offering.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {offering.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-teal-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Social Proof"
            title="Results Gallery"
            subtitle="Real outcomes from real students. Replace placeholders with your score report images anytime."
          />
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {portfolioData.gedResults.map((result, i) => (
              <div key={result.id} className="mb-4">
                <ResultCard result={result} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-900/20 to-black/40 p-10 text-center backdrop-blur-xl"
        >
          <h2 className="text-2xl font-bold text-white md:text-3xl">Ready to Pass on Your First Attempt?</h2>
          <p className="mt-4 text-slate-400">
            Next intake is filling fast. Secure your spot and start with a personalized study roadmap.
          </p>
          <div className="mt-8">
            <CTAButton to="/contact">Enroll in Next Intake</CTAButton>
          </div>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
