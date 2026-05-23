import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { content } from "@/lib/content";
import { business } from "@/lib/business";

export function generateStaticParams() {
  return content.doulas.list.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doula = content.doulas.list.find((d) => d.slug === slug);
  if (!doula) return { title: `Doula — ${business.name}` };
  return {
    title: `${doula.name} — ${business.name}`,
    description: doula.shortBio,
  };
}

export default async function DoulaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doula = content.doulas.list.find((d) => d.slug === slug);
  if (!doula) notFound();

  const others = content.doulas.list.filter((d) => d.slug !== slug);

  return (
    <>
      <Nav />
      <main className="flex-grow pt-[100px] md:pt-[140px]">
        <article className="relative">
          {/* Background blob */}
          <div className="absolute -left-32 top-20 w-[360px] h-[360px] bg-bg-warm/40 blob-breathe pointer-events-none" aria-hidden />

          <div className="max-w-[1300px] mx-auto px-5 md:px-8 relative">
            {/* Back link */}
            <Link
              href="/#doulas"
              className="inline-flex items-center gap-2 text-ink-muted hover:text-accent text-[0.92rem] transition-colors mb-8 md:mb-12 min-h-[44px]"
            >
              <span aria-hidden>←</span>
              Back to all doulas
            </Link>

            <header className="grid grid-cols-12 gap-x-6 md:gap-x-12 gap-y-10 mb-16 md:mb-24">
              {/* Photo */}
              <div className="col-span-12 md:col-span-5">
                <div className="relative aspect-[4/5] w-full max-w-[480px] blob overflow-hidden">
                  <Image
                    src={doula.image.src}
                    alt={doula.image.alt}
                    fill
                    priority
                    sizes="(min-width:768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Bio header */}
              <div className="col-span-12 md:col-span-7 md:pt-6">
                <span className="label text-accent">{doula.location}</span>
                <h1 className="display text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-[-0.02em] text-ink mt-3">
                  {doula.name}
                </h1>
                <p className="mt-3 text-ink-muted text-[1.1rem]">{doula.role}</p>

                {/* Quick facts */}
                <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-ink/15 pt-6">
                  <div>
                    <dt className="label text-ink-muted">Trained</dt>
                    <dd className="text-ink text-[0.95rem] mt-1.5 leading-snug">
                      {doula.trained}
                    </dd>
                  </div>
                  <div>
                    <dt className="label text-ink-muted">With Milkwood</dt>
                    <dd className="text-ink text-[0.95rem] mt-1.5">
                      {doula.joinedYear}
                    </dd>
                  </div>
                  <div>
                    <dt className="label text-ink-muted">Languages</dt>
                    <dd className="text-ink text-[0.95rem] mt-1.5">
                      {doula.languages.join(" · ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="label text-ink-muted">Availability</dt>
                    <dd className="text-accent text-[0.95rem] mt-1.5">
                      {doula.availability}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8">
                  <Link
                    href="/#inquire"
                    className="group inline-flex items-center gap-2 bg-ink text-on-accent rounded-full pl-6 pr-3 py-3 hover:bg-accent transition-colors min-h-[52px]"
                  >
                    <span className="text-[0.95rem]">Inquire about working with {doula.name.split(" ")[0]}</span>
                    <span className="w-9 h-9 rounded-full bg-accent text-on-accent group-hover:bg-on-accent group-hover:text-ink flex items-center justify-center transition-colors">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </header>

            {/* Quote */}
            <blockquote className="bg-bg-section rounded-[36px] p-7 md:p-12 mb-16 md:mb-20 max-w-[1000px]">
              <span className="display italic text-accent text-[4rem] leading-[0.5] block" aria-hidden>
                &ldquo;
              </span>
              <p className="display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.35] text-ink mt-2">
                {doula.quote}
              </p>
            </blockquote>

            {/* Long bio + specialties */}
            <section className="grid grid-cols-12 gap-x-6 md:gap-x-12 gap-y-12 mb-20 md:mb-28">
              <div className="col-span-12 md:col-span-7">
                <h2 className="label text-accent mb-5">Full bio</h2>
                <div className="space-y-5">
                  {doula.longBio.map((p, i) => (
                    <p key={i} className="text-ink text-[1.05rem] leading-[1.75] max-w-[58ch]">
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <aside className="col-span-12 md:col-span-5 md:pl-8 md:border-l md:border-ink/15 space-y-10">
                <div>
                  <h3 className="label text-accent mb-4">Specialties</h3>
                  <ul className="space-y-2.5">
                    {doula.specialties.map((s) => (
                      <li key={s} className="text-ink text-[0.97rem] flex gap-3 leading-snug">
                        <span className="text-accent shrink-0">·</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="label text-accent mb-4">Certifications</h3>
                  <ul className="space-y-2.5">
                    {doula.certifications.map((c) => (
                      <li key={c} className="text-ink text-[0.95rem] leading-snug">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </section>

            {/* Other doulas */}
            <section className="border-t border-ink/15 pt-14 pb-20">
              <h2 className="display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.02em] text-ink mb-10 max-w-[24ch]">
                The rest of the Milkwood team
              </h2>
              <ul className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
                {others.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/doulas/${d.slug}`}
                      className="block group"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden blob">
                        <Image
                          src={d.image.src}
                          alt={d.image.alt}
                          fill
                          sizes="(min-width:768px) 22vw, 45vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                      <h3 className="display text-[1.2rem] md:text-[1.3rem] leading-tight mt-3 text-ink group-hover:text-accent transition-colors">
                        {d.name}
                      </h3>
                      <p className="mt-1 text-ink-muted text-[0.82rem] leading-snug">{d.role}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
