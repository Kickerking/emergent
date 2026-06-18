import { Link } from "react-router-dom";
import { NAV, PROFILE } from "@/data/site";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-sand/10 bg-ink-800" data-testid="site-footer">
      <div className="lux-container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-serif text-lg text-gold">
                AJ
              </span>
              <span className="font-serif text-2xl text-sand">Abdulla Jabir</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">
              {PROFILE.shortBio}
            </p>
            <p className="mt-6 font-serif text-xl italic text-gold/90">
              Building. Contributing. Persevering.
            </p>
          </div>

          {/* Nav columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {NAV.slice(0, 6).map((item) => (
              <div key={item.label}>
                <Link
                  to={item.to}
                  className="text-[0.7rem] uppercase tracking-[0.18em] text-gold"
                >
                  {item.label}
                </Link>
                <ul className="mt-4 space-y-2.5">
                  {item.children?.slice(0, 4).map((child) => (
                    <li key={child.label}>
                      <Link
                        to={child.to}
                        className="text-sm text-mist hover:text-sand transition-colors"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <span className="text-[0.7rem] uppercase tracking-[0.18em] text-gold">Contact</span>
            <ul className="mt-4 space-y-3 text-sm text-mist">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold/70" />
                <a href={`mailto:${PROFILE.email}`} className="hover:text-sand transition-colors">
                  {PROFILE.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold/70" />
                <span>{PROFILE.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-gold/70" />
                <span>Malé · Kaashidhoo<br />Republic of Maldives</span>
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              {PROFILE.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-xs uppercase tracking-widest text-mist hover:text-gold transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-sand/10 pt-8 text-xs text-mist md:flex-row">
          <p>© {year} Abdulla Jabir. All rights reserved.</p>
          <p className="text-mist/60">Built with dignity, for the Maldives.</p>
        </div>
      </div>
    </footer>
  );
}
