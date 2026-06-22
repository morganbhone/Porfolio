import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function AnimatedNumber({ value, suffix = "" }) {
  const { ref, inView } = useInView();
  const numeric = parseFloat(value.replace(/[^0-9.]/g, ""));
  const prefix = value.startsWith("Top") ? "Top " : "";
  const isTop = value.startsWith("Top");
  const [display, setDisplay] = useState(isTop ? 0 : 0);

  useEffect(() => {
    if (!inView) return;

    if (isTop) {
      setDisplay(numeric);
      return;
    }

    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(numeric * eased * 10) / 10);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, numeric, isTop]);

  if (isTop) {
    return (
      <span ref={ref}>
        {prefix}
        {numeric}
        {suffix}
      </span>
    );
  }

  const hasDecimal = value.includes(".");
  const formatted = hasDecimal ? display.toFixed(1) : Math.round(display);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatsGrid({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.35 }}
          className="glass-card glow-border rounded-2xl p-6 text-center"
        >
          <p className="text-3xl font-bold text-white md:text-4xl">
            <AnimatedNumber value={stat.value} suffix={stat.suffix} />
          </p>
          <p className="mt-2 text-xs text-slate-400 md:text-sm">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
