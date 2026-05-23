import { business } from "@/lib/business";
import { content } from "@/lib/content";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-bg pt-16 pb-10 px-5 md:px-8 relative overflow-hidden">
      <div className="absolute -bottom-20 -right-20 w-[320px] h-[320px] bg-bg-warm/45 blob-breathe pointer-events-none" aria-hidden />

      <div className="max-w-[1400px] mx-auto relative">
        <div className="grid grid-cols-12 gap-x-5 md:gap-x-10 gap-y-10 border-t border-ink/15 pt-12">
          <div className="col-span-12 md:col-span-5">
            <span className="text-[1.7rem] md:text-[1.95rem] text-ink">
              <Logo />
            </span>
            <p className="mt-4 text-ink-muted text-[0.98rem] leading-[1.6] max-w-[36ch]">
              {business.tagline}
            </p>
            <p className="mt-6 text-ink-muted text-[0.88rem] leading-[1.6]">
              {content.footer.address}
            </p>
          </div>

          <div className="col-span-6 md:col-span-2">
            <h3 className="label text-accent mb-4">Visit</h3>
            <ul className="space-y-3 text-ink text-[0.95rem]">
              {content.nav.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-accent transition-colors">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 md:col-span-2">
            <h3 className="label text-accent mb-4">Elsewhere</h3>
            <ul className="space-y-3 text-ink text-[0.95rem]">
              {business.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    {s.name} →
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-3">
            <h3 className="label text-accent mb-4">Quiet times</h3>
            <ul className="space-y-2 text-ink-muted text-[0.92rem] leading-[1.55]">
              <li>Tues — Fri · 9am–5pm</li>
              <li>Saturdays · By appointment</li>
              <li>Sun · Mon · No phone</li>
              <li>On-call doula line · 24/7</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-ink/15 pt-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <p className="text-ink-muted text-[0.85rem]">{content.footer.copyright}</p>
          <ul className="flex gap-5 text-ink-muted text-[0.85rem]">
            {content.footer.links.map((l) => (
              <li key={l.name}>
                <a href={l.href} className="hover:text-accent transition-colors">
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
