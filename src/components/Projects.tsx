import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="mx-auto max-w-5xl px-4 py-24">
      <div className="flex items-end justify-between">
        <div>
          <p className="section-label mb-3">03 - Work</p>
          <h2 className="font-display max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">
            Selected projects
          </h2>
        </div>
        <span className="hidden font-mono text-sm text-mute sm:block">
          {String(projects.length).padStart(2, "0")} projects
        </span>
      </div>

      <div className="mt-12 grid gap-4">
        {featured && (
          <a
            href={featured.href}
            className="noise-card card-glow group relative grid overflow-hidden rounded-3xl p-8 transition-colors hover:border-acid/60 sm:grid-cols-[1fr_auto] sm:p-10"
          >
            <div
              className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${featured.gradient}`}
            />
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-acid">
                Featured · {featured.year}
              </span>
              <h3 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-md text-mute">{featured.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-acid/25 bg-ink/40 px-3 py-1 font-mono text-xs uppercase tracking-wider text-bone transition-colors group-hover:border-acid/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <ArrowUpRight className="h-6 w-6 shrink-0 self-start text-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-acid" />
          </a>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          {rest.map((project, i) => (
            <a
              key={project.title}
              href={project.href}
              className={`noise-card card-glow group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-colors hover:border-acid/60 ${
                i % 2 === 0 ? "card-glow-alt" : ""
              }`}
            >
              <div
                className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${project.gradient}`}
              />
              <div className="flex items-start justify-between">
                <span className="font-display flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-xs font-semibold">
                  {project.initials}
                </span>
                <ArrowUpRight className="h-4 w-4 text-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-acid" />
              </div>
              <h3 className="font-display mt-5 text-lg font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm text-mute">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-acid/25 bg-ink/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mute transition-colors group-hover:border-acid/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
