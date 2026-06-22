import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "../components/ui/SocialIcons";
import PageWrapper from "../components/ui/PageWrapper";
import { SectionHeading } from "../components/ui/GradientText";
import { portfolioData } from "../data/portfolioData";

export default function Tech() {
  return (
    <PageWrapper>
      <section className="px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-7xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-mono text-sm uppercase tracking-[0.2em] text-cyan-400"
          >
            ICT & Robotics
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Building the Future:{" "}
            <span className="gradient-text">Tech Literacy & Robotics</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-400"
          >
            Advanced youth and adult programs spanning coding, STEM architecture, and hands-on
            robotics — designed to ship real projects, not just complete tutorials.
          </motion.p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Curriculum" title="Program Breakdown" align="left" />
          <div className="grid gap-6 lg:grid-cols-3">
            {portfolioData.techCurriculum.map((program, i) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card glow-border rounded-2xl p-8 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.12)]"
              >
                <h3 className="text-xl font-bold text-white">{program.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{program.description}</p>
                <ul className="mt-6 space-y-2 border-t border-white/10 pt-6">
                  {program.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-center gap-2 font-mono text-xs text-cyan-300/80"
                    >
                      <span className="h-1 w-1 rounded-full bg-cyan-400" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Portfolio"
            title="Technical Bento Grid"
            subtitle="Software applications, platforms, and curriculum frameworks — each built to production standards."
          />

          <div className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {portfolioData.bentoProjects.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                whileHover={{ scale: 1.01 }}
                className={`glass-card glow-border glow-border-hover group flex flex-col justify-between rounded-2xl p-6 ${project.span}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-bold text-white md:text-xl">{project.title}</h3>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="shrink-0 rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-cyan-400/40 hover:text-white"
                    >
                      <GithubIcon size={18} />
                    </a>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-cyan-400 opacity-0 transition group-hover:opacity-100"
                  >
                    View <ExternalLink size={12} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
