export default function GradientText({ children, as: Tag = "span", className = "" }) {
  return <Tag className={`gradient-text ${className}`}>{children}</Tag>;
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const alignClass =
    align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center";

  return (
    <div className={`mb-12 md:mb-16 ${alignClass}`}>
      {eyebrow && (
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400 md:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
