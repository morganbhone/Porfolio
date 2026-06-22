import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function CTAButton({
  to,
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-colors";
  const variants = {
    primary:
      "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40",
    outline:
      "border border-white/20 bg-white/5 text-white hover:border-violet-400/50 hover:bg-violet-500/10",
    ghost: "text-violet-300 hover:text-white hover:bg-white/5",
  };

  const motionProps = {
    whileHover: { scale: 1.04 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring", stiffness: 400, damping: 17 },
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={classes} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...props}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" className={classes} {...motionProps} {...props}>
      {children}
    </motion.button>
  );
}
