import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS, getProjectPath, type CodeLine, type ProjectItem } from '../data/projects';
import { Navbar } from './Navbar';

const TOKEN_COLORS: Record<NonNullable<CodeLine['tokens'][number]['tone']>, string> = {
  keyword: 'text-[#C6F432]',
  string: 'text-[#9BA3AF]',
  fn: 'text-[#EDEDED]',
  comment: 'text-[#55555C]',
  plain: 'text-[#B4B4BB]',
};

export function ProjectPage({ project }: { project: ProjectItem }) {
  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id)
    .sort((a, b) => {
      const aMatch = a.categories.filter((c) => project.categories.includes(c)).length;
      const bMatch = b.categories.filter((c) => project.categories.includes(c)).length;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  return (
    <>
      <Navbar isHome={false} />
      <main className="py-10 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.06em] uppercase text-[#6B6B73]"
          >
            <a href="/" className="transition-colors hover:text-[#C6F432]">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="/#work" className="transition-colors hover:text-[#C6F432]">
              Work
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#EDEDED]">{project.code}</span>
          </nav>

          <article className="mx-auto max-w-[960px]">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.08em] uppercase text-[#8A8A93]">
              <span className="inline-flex items-center gap-2 text-[#C6F432]">
                <span className="h-1.5 w-1.5 rounded-[2px] bg-[#C6F432]" />
                Case Study · {project.code}
              </span>
              <span className="text-[#3A3A40]">·</span>
              <span>{project.year}</span>
              <span className="text-[#3A3A40]">·</span>
              <span>{project.tagLine}</span>
            </div>

            <h1 className="mt-4 text-[34px] leading-[1.06] font-semibold tracking-[-0.04em] text-[#F2F2F2] sm:text-[46px] lg:text-[54px]">
              {project.title}
            </h1>

            <p className="mt-5 text-[16px] leading-[1.65] text-[#B4B4BB] sm:text-[18px]">
              {project.overview}
            </p>

            {/* Primary Visual: Full-Color Hardware/App Photo or Code Preview */}
            {project.drawerImage ? (
              <figure className="mt-8 overflow-hidden rounded-2xl border border-[#1C1C1F] bg-[#0F0F10]">
                <img
                  src={project.drawerImage}
                  alt={project.drawerImageCaption ?? project.title}
                  width={project.drawerImageWidth}
                  height={project.drawerImageHeight}
                  decoding="async"
                  className="max-h-[460px] w-full object-cover"
                />
                {project.drawerImageCaption && (
                  <figcaption className="border-t border-[#18181B] px-5 py-3 font-mono text-[11px] text-[#C6F432]">
                    {project.drawerImageCaption}
                  </figcaption>
                )}
              </figure>
            ) : (
              project.codePreview && (
                <div className="mt-8 overflow-hidden rounded-2xl border border-[#1C1C1F] bg-[#0C0C0D] p-5 font-mono text-[12px] leading-[1.7] sm:p-7">
                  <div className="w-full overflow-x-auto">
                    {project.codePreview.map((line, i) => (
                      <div key={i} className="flex gap-4 whitespace-nowrap">
                        <span className="w-5 shrink-0 select-none text-[#3A3A40]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>
                          {line.tokens.length === 0 ? (
                            '\u00A0'
                          ) : (
                            line.tokens.map((tok, j) => (
                              <span key={j} className={TOKEN_COLORS[tok.tone ?? 'plain']}>
                                {tok.text}
                              </span>
                            ))
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}

            {/* Measured KPIs */}
            <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#1C1C1F] bg-[#0F0F10] sm:grid-cols-3">
              {project.metrics.map((kpi, idx) => (
                <div
                  key={kpi.label}
                  className={`px-5 py-4 ${
                    idx < project.metrics.length - 1
                      ? 'border-b border-[#1C1C1F] sm:border-r sm:border-b-0'
                      : ''
                  }`}
                >
                  <div className="text-[22px] font-semibold tracking-[-0.03em] text-[#C6F432] sm:text-[26px]">
                    {kpi.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] tracking-[0.03em] text-[#6B6B73]">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>

            {/* System Architecture */}
            <section className="mt-12" aria-labelledby="arch-heading">
              <h2
                id="arch-heading"
                className="font-mono text-xs tracking-[0.12em] uppercase text-[#C6F432]"
              >
                <span className="text-[#55555C]">—</span> System architecture
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {project.architecture.map((stage) => (
                  <div
                    key={stage.stage}
                    className="rounded-xl border border-[#222226] bg-[#0F0F10] p-4"
                  >
                    <h3 className="mb-3 font-mono text-[11px] tracking-[0.08em] uppercase text-[#C6F432]">
                      {stage.stage}
                    </h3>
                    <ul className="flex flex-col gap-2">
                      {stage.nodes.map((node) => (
                        <li
                          key={node}
                          className="rounded-md border border-[#26262A] bg-[#131315] px-2.5 py-2 font-mono text-[11px] leading-[1.35] text-[#D4D4D8]"
                        >
                          {node}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Engineering Highlights */}
            <section className="mt-12" aria-labelledby="highlights-heading">
              <h2
                id="highlights-heading"
                className="font-mono text-xs tracking-[0.12em] uppercase text-[#C6F432]"
              >
                <span className="text-[#55555C]">—</span> Engineering highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#18181B] bg-[#0F0F10]/60 px-4 py-3.5 text-[15px] leading-[1.65] text-[#B4B4BB]"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#C6F432]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Complete Technology Stack */}
            <section className="mt-12" aria-labelledby="stack-heading">
              <h2
                id="stack-heading"
                className="font-mono text-xs tracking-[0.12em] uppercase text-[#C6F432]"
              >
                <span className="text-[#55555C]">—</span> Technology stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex h-8 items-center rounded-lg border border-[#222226] bg-[#131315] px-3 font-mono text-xs text-[#EDEDED]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Action Links */}
            <div className="mt-10 flex flex-wrap items-center gap-3 border-y border-[#18181B] py-6">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#C6F432] px-4 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#d2f857]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View source on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {project.secondaryLink && (
                <a
                  href={project.secondaryLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#2A2A2E] bg-[#0F0F10] px-4 text-sm font-semibold text-[#EDEDED] transition-colors hover:border-[#C6F432]/50 hover:text-[#C6F432]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {project.secondaryLink.label}
                </a>
              )}

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#2A2A2E] bg-[#0F0F10] px-4 text-sm font-semibold text-[#EDEDED] transition-colors hover:border-[#C6F432]/50 hover:text-[#C6F432]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                Discuss on LinkedIn
              </a>

              <a
                href="/#contact"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#2A2A2E] bg-[#0F0F10] px-4 text-sm font-semibold text-[#EDEDED] transition-colors hover:border-[#C6F432]/50 hover:text-[#C6F432]"
              >
                Hire / Contact Danidu
              </a>
            </div>

            {/* Author Attribution Strip */}
            <aside className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#1C1C1F] bg-[#0F0F10] p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <div className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-[#C6F432]">
                  Built by
                </div>
                <div className="mt-1 text-lg font-semibold text-[#EDEDED]">{PROFILE.fullName}</div>
                <p className="mt-1 text-sm text-[#8A8A93]">
                  Software, IoT, Robotics &amp; AI Engineer · {PROFILE.location}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="/#journey"
                  className="inline-flex h-9 items-center rounded-lg border border-[#2A2A2E] px-3.5 font-mono text-xs text-[#EDEDED] transition-colors hover:border-[#C6F432]/50 hover:text-[#C6F432]"
                >
                  Experience &amp; Education
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download="Danidu-Sennath-Resume.pdf"
                  className="inline-flex h-9 items-center rounded-lg border border-[#2A2A2E] px-3.5 font-mono text-xs text-[#EDEDED] transition-colors hover:border-[#C6F432]/50 hover:text-[#C6F432]"
                >
                  Resume PDF
                </a>
              </div>
            </aside>
          </article>

          {/* Related Case Studies */}
          <section className="mx-auto mt-16 max-w-[960px]" aria-labelledby="more-projects-heading">
            <div className="flex items-center justify-between gap-4">
              <h2
                id="more-projects-heading"
                className="text-xl font-semibold tracking-[-0.025em] text-[#EDEDED] sm:text-2xl"
              >
                More engineering case studies
              </h2>
              <a
                href="/#work"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C6F432] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                All 8 projects
              </a>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {relatedProjects.map((other) => (
                <a
                  key={other.id}
                  href={getProjectPath(other.id)}
                  className="group flex flex-col justify-between rounded-2xl border border-[#1C1C1F] bg-[#0F0F10] p-5 transition-colors hover:border-[#C6F432]/40"
                >
                  <div>
                    <div className="font-mono text-[11px] text-[#C6F432]">
                      {other.code} · {other.year}
                    </div>
                    <h3 className="mt-2 text-[17px] leading-[1.25] font-semibold text-[#EDEDED] group-hover:text-white">
                      {other.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-[1.6] text-[#8A8A93]">
                      {other.summary}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#EDEDED] group-hover:text-[#C6F432]">
                    Read case study
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-[#161618] py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-5 font-mono text-[11.5px] tracking-[0.04em] text-[#55555C] sm:flex-row sm:items-center lg:px-20">
          <span>© 2026 {PROFILE.name} · Where circuits think and code moves.</span>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/" className="text-[#8A8A93] transition-colors hover:text-[#C6F432]">
              Portfolio home
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#EDEDED]"
            >
              github/DaniduZe
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#EDEDED]"
            >
              in/danidu-sennath
            </a>
            <a
              href={PROFILE.mediumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#EDEDED]"
            >
              medium/@danidusennath
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
