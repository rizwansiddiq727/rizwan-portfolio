import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-4 py-24">
      <p className="section-label mb-3">04 - Experience</p>
      <h2 className="font-display max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">
        Where I&apos;ve worked
      </h2>

      <div className="exp-list mt-12">
        {experience.map((job) => (
          <div
            key={`${job.company}-${job.period}`}
            className="exp-row group grid gap-2 py-7 transition-colors sm:grid-cols-[1fr_1fr_2fr] sm:items-center sm:gap-6"
          >
            <span className="font-mono text-sm text-mute">{job.period}</span>
            <div>
              <h3 className="font-display text-lg font-semibold group-hover:text-acid">
                {job.role}
              </h3>
              <p className="font-mono text-xs uppercase tracking-wider text-mute">
                {job.company}
              </p>
            </div>
            <p className="text-sm text-mute">{job.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
