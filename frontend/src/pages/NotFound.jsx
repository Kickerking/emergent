import { Link } from "react-router-dom";
import { Seo } from "@/lib/seo";
import { CTALink } from "@/components/common/Buttons";
import IMG from "@/data/images";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" />
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink">
        <img src={IMG.underwater} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative lux-container text-center">
          <span className="eyebrow">404</span>
          <h1 className="mt-5 font-serif text-6xl md:text-8xl font-light text-sand">Lost at sea</h1>
          <p className="mx-auto mt-6 max-w-lg text-mist">
            The page you are looking for has drifted beyond the horizon. Let us guide you
            back to shore.
          </p>
          <div className="mt-9 flex justify-center">
            <CTALink to="/" variant="gold">Return Home</CTALink>
          </div>
        </div>
      </section>
    </>
  );
}
