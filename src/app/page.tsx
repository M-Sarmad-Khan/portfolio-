import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { ScrollObserver } from "@/components/ScrollObserver";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { siteContent } from "@/content";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <ScrollObserver />

      <main
        id="main-content"
        className="mx-auto max-w-[1120px] px-[clamp(20px,5vw,64px)]"
      >
        {/* HERO */}
        <section className="pt-8 pb-16 md:pt-12 md:pb-24">
          <p
            className="portfolio-wave text-center font-bold tracking-[-0.04em] select-none"
            style={{
              fontSize: "clamp(3.25rem, 11vw, 8.25rem)",
              lineHeight: 0.95,
            }}
          >
            PORTFOLIO
          </p>

          <div className="mt-10 grid grid-cols-1 items-center gap-12 md:mt-14 md:grid-cols-12">
            {/* Clean Profile Photo on Left */}
            <div className="profile-slide md:col-span-5">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-2xl bg-[var(--surface)]">
                <Image
                  src="/profile.jpg"
                  alt="Muhammad Sarmad Khan"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Intro & Stacked Buttons on Right */}
            <div className="md:col-span-7 md:pl-4">
              <h1
                className="hero-stagger font-bold tracking-[-0.03em] text-[var(--text)]"
                style={{
                  fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
                  lineHeight: 1.08,
                  animationDelay: "80ms",
                }}
              >
                I&apos;m Sarmad Khan,
                <br />
                an AI Engineer.
              </h1>

              <p
                className="hero-stagger mt-5 max-w-[52ch] text-[16px] font-medium leading-[1.65] text-[var(--text)]"
                style={{ animationDelay: "160ms" }}
              >
                BS Artificial Intelligence graduate from{" "}
                <strong className="font-bold">FAST-NUCES</strong> (2022–2026) and
                former Research Assistant at{" "}
                <strong className="font-bold">DFKI Germany</strong>. I architect
                production <strong className="font-bold">RAG pipelines</strong>,
                distill vision models for edge deployment, and build autonomous{" "}
                <strong className="font-bold">agentic workflows</strong>.
              </p>

              <div
                className="hero-stagger mt-8 flex max-w-[260px] flex-col gap-3"
                style={{ animationDelay: "240ms" }}
              >
                <a
                  href={siteContent.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-label inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[var(--btn-bg)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-text)] no-underline transition-opacity duration-200 hover:opacity-90"
                >
                  LinkedIn
                </a>
                <a
                  href="#experience"
                  className="font-mono-label inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[var(--btn-bg)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-text)] no-underline transition-opacity duration-200 hover:opacity-90"
                >
                  Experience
                </a>
                <a
                  href={siteContent.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-label inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[var(--btn-bg)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-text)] no-underline transition-opacity duration-200 hover:opacity-90"
                >
                  GitHub
                </a>
                <a
                  href="/work/formmate"
                  className="font-mono-label inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[var(--btn-bg)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--btn-text)] no-underline transition-opacity duration-200 hover:opacity-90"
                >
                  FYP Thesis
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 01 / ABOUT */}
        <section id="about" className="scroll-mt-16 pb-20 md:pb-28">
          <div className="hairline mb-10" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                01 / ABOUT
              </span>
              <h2
                className="mt-2 font-bold tracking-[-0.02em] text-[var(--text)]"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", lineHeight: 1.1 }}
              >
                About Me
              </h2>
            </div>
            <div className="reveal md:col-span-9">
              <div className="max-w-[62ch] space-y-4 text-[16px] font-medium leading-[1.65] text-[var(--text)]">
                {siteContent.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <dl className="mt-8 grid grid-cols-1 border-t border-[var(--line)] sm:grid-cols-2">
                {siteContent.about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-b border-[var(--line)] py-3 pr-4"
                  >
                    <dt className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[var(--text)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 02 / EXPERIENCE & RESEARCH */}
        <section id="experience" className="scroll-mt-16 pb-20 md:pb-28">
          <div className="hairline mb-10" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                02 / EXPERIENCE
              </span>
              <h2
                className="mt-2 font-bold tracking-[-0.02em] text-[var(--text)]"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", lineHeight: 1.1 }}
              >
                Industry &amp; Research
              </h2>
            </div>

            <div className="reveal space-y-12 md:col-span-9">
              {/* Industry Experience */}
              <div>
                <div className="flex items-baseline justify-between border-b border-[var(--line-strong)] pb-3">
                  <h3 className="text-xl font-bold tracking-[-0.01em] text-[var(--text)]">
                    Industry Experience
                  </h3>
                  <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    04 Roles
                  </span>
                </div>
                <div className="divide-y divide-[var(--line)]">
                  {siteContent.industryExperience.map((exp) => (
                    <article
                      key={`${exp.role}-${exp.company}`}
                      className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-6"
                    >
                      <div className="md:col-span-4">
                        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text)]">
                          {exp.period}
                        </p>
                        <p className="font-mono-label mt-1 text-[11px] font-medium text-[var(--text-muted)]">
                          {exp.location}
                        </p>
                      </div>
                      <div className="md:col-span-8">
                        <h4 className="text-lg font-bold tracking-[-0.01em] text-[var(--text)]">
                          {exp.role}
                        </h4>
                        <p className="font-mono-label mt-0.5 text-xs font-semibold text-[var(--text-muted)]">
                          {exp.company}
                        </p>
                        {exp.highlights.length > 0 && (
                          <ul className="mt-2.5 list-disc space-y-1 pl-4 text-[14px] font-medium leading-[1.6] text-[var(--text)]">
                            {exp.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Research Work */}
              <div>
                <div className="flex items-baseline justify-between border-b border-[var(--line-strong)] pb-3">
                  <h3 className="text-xl font-bold tracking-[-0.01em] text-[var(--text)]">
                    Research Work
                  </h3>
                  <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    03 Labs &amp; FYP
                  </span>
                </div>
                <div className="divide-y divide-[var(--line)]">
                  {siteContent.research.map((item) => (
                    <article
                      key={item.id}
                      className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-6"
                    >
                      <div className="md:col-span-4">
                        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text)]">
                          {item.period}
                        </p>
                        <span className="font-mono-label mt-1.5 inline-block rounded-full border border-[var(--line-strong)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--text)]">
                          {item.metric}
                        </span>
                      </div>
                      <div className="md:col-span-8">
                        <h4 className="text-lg font-bold tracking-[-0.01em] text-[var(--text)]">
                          {item.title}
                        </h4>
                        <p className="font-mono-label mt-0.5 text-xs font-semibold text-[var(--text-muted)]">
                          {item.institution}
                        </p>
                        <ul className="mt-2.5 list-disc space-y-1 pl-4 text-[14px] font-medium leading-[1.6] text-[var(--text)]">
                          {item.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 / PROJECTS */}
        <section id="projects" className="scroll-mt-16 pb-20 md:pb-28">
          <div className="hairline mb-10" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                03 / PROJECTS
              </span>
              <h2
                className="mt-2 font-bold tracking-[-0.02em] text-[var(--text)]"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", lineHeight: 1.1 }}
              >
                Projects
              </h2>
            </div>
            <div className="md:col-span-9">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {siteContent.projects.map((project) => (
                  <div
                    key={project.slug}
                    className="project-row reveal flex flex-col justify-between rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] p-6 transition-colors"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono-label text-xs font-semibold text-[var(--text-muted)]">
                          {project.index} · {project.year}
                        </span>
                        <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                          {project.status}
                        </span>
                      </div>

                      <Link
                        href={`/work/${project.slug}`}
                        className="group mt-2 block no-underline"
                      >
                        <h3 className="text-xl font-bold tracking-[-0.01em] text-[var(--text)] group-hover:underline">
                          {project.title}
                        </h3>
                        <p className="text-sm font-semibold text-[var(--text-muted)]">
                          {project.subtitle}
                        </p>
                      </Link>

                      <ul className="mt-4 list-disc space-y-1.5 pl-4 text-[14px] font-medium leading-[1.55] text-[var(--text)]">
                        <li>{project.outcome}</li>
                        {project.keyDecisions.slice(0, 2).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                      <Link
                        href={`/work/${project.slug}`}
                        className="font-mono-label link-underline text-xs font-semibold uppercase tracking-[0.06em]"
                      >
                        Case Study -&gt;
                      </Link>
                      <div className="flex items-center gap-4 text-xs font-semibold">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono-label link-underline uppercase tracking-[0.06em]"
                          >
                            Live Demo -&gt;
                          </a>
                        )}
                        {project.repoUrl && !project.repoUrl.startsWith("{{") && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono-label link-underline uppercase tracking-[0.06em]"
                          >
                            Repo -&gt;
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 / ACHIEVEMENTS */}
        <section id="achievements" className="scroll-mt-16 pb-20 md:pb-28">
          <div className="hairline mb-10" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                04 / ACHIEVEMENTS
              </span>
              <h2
                className="mt-2 font-bold tracking-[-0.02em] text-[var(--text)]"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", lineHeight: 1.1 }}
              >
                Achievements &amp; Creativity
              </h2>
            </div>
            <div className="reveal grid grid-cols-1 gap-5 sm:grid-cols-2 md:col-span-9">
              {siteContent.achievements.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] p-6"
                >
                  <h3 className="text-xl font-bold tracking-[-0.01em] text-[var(--text)]">
                    {group.category}
                  </h3>
                  <ul className="mt-4 list-disc space-y-2 pl-4 text-[14px] font-medium leading-[1.55] text-[var(--text)]">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / STACK */}
        <section id="stack" className="scroll-mt-16 pb-20 md:pb-28">
          <div className="hairline mb-10" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                05 / STACK
              </span>
              <h2
                className="mt-2 font-bold tracking-[-0.02em] text-[var(--text)]"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", lineHeight: 1.1 }}
              >
                Technical Stack
              </h2>
            </div>
            <div className="reveal grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-9">
              {siteContent.skills.map((group) => (
                <div key={group.group} className="border-t border-[var(--line)] pt-4">
                  <h3 className="text-xl font-bold tracking-[-0.01em] text-[var(--text)]">
                    {group.group}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-[15px] font-medium text-[var(--text)]">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 / CONTACT */}
        <section id="contact" className="scroll-mt-16 pb-20 md:pb-24">
          <div className="hairline mb-10" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                06 / CONTACT
              </span>
              <h2
                className="mt-2 font-bold tracking-[-0.02em] text-[var(--text)]"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", lineHeight: 1.1 }}
              >
                Get in Touch
              </h2>
            </div>
            <div className="reveal md:col-span-9">
              <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
                <div>
                  <p className="max-w-[46ch] text-[16px] font-medium leading-[1.6] text-[var(--text)]">
                    {siteContent.contact.line}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${siteContent.email}`}
                      aria-label="Send email"
                      title={siteContent.email}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-200 hover:bg-[var(--btn-bg)] hover:text-[var(--btn-text)]"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </a>

                    <a
                      href={siteContent.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      title="GitHub"
                      className="inline-flex h-12 w-12 items-center justify-center rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-200 hover:bg-[var(--btn-bg)] hover:text-[var(--btn-text)]"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                      </svg>
                    </a>

                    <a
                      href={siteContent.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                      className="inline-flex h-12 w-12 items-center justify-center rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-200 hover:bg-[var(--btn-bg)] hover:text-[var(--btn-text)]"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                      </svg>
                    </a>

                    <a
                      href="https://www.instagram.com/msarmad.k/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      title="Instagram"
                      className="inline-flex h-12 w-12 items-center justify-center rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-200 hover:bg-[var(--btn-bg)] hover:text-[var(--btn-text)]"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    </a>

                    <CopyEmailButton email={siteContent.email} />
                  </div>
                </div>

                {/* Instagram QR Code */}
                <a
                  href="https://www.instagram.com/msarmad.k/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-fit flex-col items-center rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] p-4 no-underline transition-colors hover:bg-[var(--card)]"
                >
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&color=2A1E18&bgcolor=F6F2E9&data=https://www.instagram.com/msarmad.k/"
                    alt="Instagram QR code for @msarmad.k"
                    width={140}
                    height={140}
                    className="rounded-[4px]"
                  />
                  <span className="font-mono-label mt-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text)]">
                    Scan for Instagram
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] py-8">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-[clamp(20px,5vw,64px)]">
          <p className="font-mono-label text-xs text-[var(--text-muted)]">
            {siteContent.name} · 2026
          </p>
          <p className="font-mono-label text-xs text-[var(--text-muted)]">
            Built with Next.js &amp; TypeScript
          </p>
        </div>
      </footer>
    </div>
  );
}
