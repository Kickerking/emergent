import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const base =
  "group inline-flex items-center justify-center gap-3 px-8 py-4 text-xs md:text-sm uppercase tracking-[0.18em] font-medium transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  gold: "bg-gold text-ink hover:bg-gold-soft",
  outline: "border border-gold/60 text-gold hover:bg-gold hover:text-ink",
  ghost: "border border-sand/20 text-sand hover:border-gold hover:text-gold",
  light: "border border-ink/20 text-ink hover:bg-ink hover:text-sand",
};

export const CTALink = ({ to, children, variant = "outline", arrow = true, external, ...rest }) => {
  const cls = `${base} ${variants[variant]}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );
  if (external || (typeof to === "string" && to.startsWith("http"))) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link to={to} className={cls} {...rest}>
      {inner}
    </Link>
  );
};

export const CTAButton = ({ children, variant = "gold", arrow = false, className = "", ...rest }) => (
  <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
    {children}
    {arrow && (
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    )}
  </button>
);

export default CTALink;
