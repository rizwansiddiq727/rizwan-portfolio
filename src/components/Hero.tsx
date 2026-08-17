import { ArrowUpRight, Sparkles } from "lucide-react";
import { profile, techMarquee } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-blob absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-acid/20 blur-[110px]" />
        <div className="animate-blob absolute top-20 right-0 h-80 w-80 rounded-full bg-violet/25 blur-[110px] [animation-delay:4s]" />
      </div>

      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-acid" />
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-mute">
            {profile.availability}
          </span>
        </div>

        <h1 className="font-display max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Turning <span className="text-gradient">Figma files</span> into complete front-ends.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-mute">
          I&apos;m {profile.name}, a {profile.role.toLowerCase()} in {profile.location} with 15+
          years of experience. {profile.tagline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-acid px-6 py-3 font-mono text-sm font-medium uppercase tracking-wider text-ink transition-transform hover:scale-105"
          >
            View my work
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-mono text-sm font-medium uppercase tracking-wider text-bone transition-colors hover:border-bone"
          >
            <Sparkles className="h-4 w-4 text-acid" />
            Resume
          </a>
        </div>
      </div>

      <div className="relative mt-20 border-y border-line/80 py-4">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...techMarquee, ...techMarquee].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="font-mono text-sm uppercase tracking-widest text-mute"
            >
              {tech} <span className="text-acid">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
