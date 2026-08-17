import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-4 py-24">
      <p className="section-label mb-3">02 - Skills</p>
      <h2 className="font-display max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">
        What I bring to the table
      </h2>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <div
            key={group.title}
            className={`noise-card card-glow group rounded-3xl p-7 transition-colors hover:border-acid/60 ${
              i % 2 === 1 ? "card-glow-alt" : ""
            } ${i === 0 ? "sm:col-span-2" : ""}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold">{group.title}</h3>
                <p className="mt-1.5 max-w-sm text-sm text-mute">{group.description}</p>
              </div>
              <span className="font-mono text-3xl font-semibold text-line transition-colors group-hover:text-acid/40">
                0{i + 1}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-acid/25 bg-surface-2 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-bone transition-colors group-hover:border-acid/60"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
