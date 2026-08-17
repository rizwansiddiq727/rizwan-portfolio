import Image from "next/image";
import { profile, quickFacts } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-4 py-24">
      <p className="section-label mb-3">01 - About</p>
      <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <div className="noise-card relative flex aspect-[4/5] items-end overflow-hidden rounded-3xl p-6">
          <Image
            src="/rizwan-2.jpg"
            alt={profile.name}
            fill
            sizes="(min-width: 768px) 40vw, 90vw"
            className="object-cover object-top [filter:grayscale(15%)_saturate(1.05)_contrast(1.03)]"
            priority
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-violet/15 via-transparent to-acid/10" />
          <div className="absolute inset-0 shadow-[inset_0_0_60px_-10px_var(--color-ink)]" />
          <div className="relative">
            <p className="font-display text-2xl font-semibold [text-shadow:0_2px_12px_var(--color-ink)]">
              {profile.name}
            </p>
            <p className="font-mono text-sm text-mute [text-shadow:0_2px_12px_var(--color-ink)]">
              {profile.role}
            </p>
          </div>
        </div>

        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            A little about me
          </h2>
          <div className="mt-5 space-y-4 text-mute">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8">
            {quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-mute">
                  {fact.label}
                </dt>
                <dd className="font-display mt-1 text-xl font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
