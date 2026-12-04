import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { siteContent } from "@/content";

export function generateStaticParams() {
  return siteContent.projects.map((p) => ({ slug: p.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = siteContent.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Header />

      <main
        id="main-content"
        className="mx-auto max-w-[1120px] px-[clamp(20px,5vw,64px)] py-16 md:py-24"
      >
        <Link
          href="/#work"
          className="font-mono-label link-underline text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]"
        >
          &lt;- Back to work
        </Link>

        <header className="mt-8 border-b border-[var(--line)] pb-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span className="font-mono-label text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
              CASE STUDY {project.index} · {project.status}
            </span>
            <span className="font-mono-label text-xs text-[var(--text-muted)]">
              {project.period}
            </span>
          </div>
          <h1
            className="mt-3 font-medium tracking-[-0.03em] text-[var(--text)]"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.05 }}
          >
            {project.title}
          </h1>
          <p className="mt-2 text-lg text-[var(--text-muted)]">
            {project.subtitle}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dt className="font-mono-label text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {m.label}
                </dt>
                <dd className="font-mono-label mt-1 text-2xl font-medium text-[var(--text)]">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-10 md:col-span-8">
            <section>
              <h2 className="font-mono-label text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Problem
              </h2>
              <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--text)]">
                {project.problem}
              </p>
            </section>

            <section>
              <h2 className="font-mono-label text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
                What I Built
              </h2>
              <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--text)]">
                {project.whatIBuilt}
              </p>
            </section>

            <section>
              <h2 className="font-mono-label text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Key Decisions
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[1.6] text-[var(--text)]">
                {project.keyDecisions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-mono-label text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Result
              </h2>
              <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--text)]">
                {project.result}
              </p>
            </section>
          </div>

          <aside className="space-y-8 md:col-span-4">
            <div className="border-t border-[var(--line)] pt-4">
              <h2 className="font-mono-label text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Role
              </h2>
              <p className="mt-2 text-sm text-[var(--text)]">{project.role}</p>
            </div>

            <div className="border-t border-[var(--line)] pt-4">
              <h2 className="font-mono-label text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-label rounded-full border border-[var(--line)] px-2.5 py-0.5 text-[11px] uppercase tracking-[0.04em] text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--line)] pt-4">
              <h2 className="font-mono-label text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Links
              </h2>
              <div className="mt-3 flex flex-col gap-3 text-sm">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline w-fit"
                  >
                    Live Demo -&gt;
                  </a>
                )}
                {project.repoUrl && !project.repoUrl.startsWith("{{") && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline w-fit"
                  >
                    View Repository -&gt;
                  </a>
                )}
                {project.repoUrl && project.repoUrl.startsWith("{{") && (
                  <span className="font-mono-label text-xs text-[var(--text-muted)]">
                    Repository: {project.repoUrl}
                  </span>
                )}
                {project.thesisUrl && (
                  <span className="font-mono-label text-xs text-[var(--text-muted)]">
                    FYP Thesis PDF: {project.thesisUrl}
                  </span>
                )}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
