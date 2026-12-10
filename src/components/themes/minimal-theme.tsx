import type { PortfolioData } from "@/lib/validation";
import { formatDateRange } from "@/lib/format";
import {
  Avatar,
  BulletList,
  ContactLine,
  displayName,
  LevelDots,
  ProjectLinks,
  ProjectThumb,
  SocialLinks,
  TechTags,
} from "./shared";

function Heading({ children }: { children: string }) {
  return (
    <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-ink-muted">
      {children}
    </h2>
  );
}

export function MinimalTheme({ data }: { data: PortfolioData }) {
  const b = data.basic_info;
  const name = displayName(data);
  const skills = data.skills.filter((s) => s.name.trim());
  const education = data.education.filter((e) => e.degree.trim() || e.institution.trim());
  const projects = data.projects.filter((p) => p.title.trim());

  return (
    <div data-theme="minimal" className="@container min-h-full bg-[#fbfaf7] font-sans text-ink print:bg-white">
      <div className="mx-auto w-full max-w-5xl px-6 py-12 @3xl:px-10 @3xl:py-20">
        <header className="print-avoid-break flex flex-col gap-6 @4xl:flex-row @4xl:items-start @4xl:justify-between">
          <div className="flex items-start gap-5">
            <Avatar
              src={b.avatar_url}
              name={name}
              className="h-20 w-20 shrink-0 rounded-full border border-line @4xl:h-28 @4xl:w-28"
            />
            <div className="min-w-0">
              <h1 className="font-display text-[2.75rem] leading-none tracking-tight @4xl:text-6xl">
                {name}
              </h1>
              {b.title.trim() && <p className="mt-3 text-lg text-ink-soft">{b.title}</p>}
              <ContactLine basic={b} className="mt-4 text-ink-soft" />
            </div>
          </div>
          <SocialLinks socials={b.socials} className="shrink-0" itemClassName="bg-white" />
        </header>

        <div className="mt-14 grid gap-12 @4xl:grid-cols-[290px_minmax(0,1fr)] @4xl:gap-16">
          <aside className="space-y-10">
            {b.bio.trim() && (
              <section className="print-avoid-break">
                <Heading>About</Heading>
                <p className="mt-3 whitespace-pre-line text-[15px] leading-7 text-ink-soft">{b.bio}</p>
              </section>
            )}

            {skills.length > 0 && (
              <section className="print-avoid-break">
                <Heading>Skills</Heading>
                <ul className="mt-4 space-y-2.5">
                  {skills.map((skill, index) => (
                    <li key={`${skill.name}-${index}`} className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium">{skill.name}</span>
                      {skill.level && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted">
                          <LevelDots level={skill.level} className="text-ink" />
                          {skill.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {education.length > 0 && (
              <section className="print-avoid-break">
                <Heading>Education</Heading>
                <ul className="mt-4 space-y-4">
                  {education.map((item, index) => (
                    <li key={index}>
                      <p className="text-sm font-semibold">{item.degree}</p>
                      <p className="text-sm text-ink-soft">{item.institution}</p>
                      {(item.graduation_year || item.grade) && (
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {[item.graduation_year, item.grade].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>

          <div className="min-w-0 space-y-14">
            {data.experience.length > 0 && (
              <section>
                <Heading>Experience</Heading>
                <ol className="mt-6 ml-1 space-y-8 border-l border-line-strong pl-6">
                  {data.experience.map((job, index) => (
                    <li key={index} className="relative print-avoid-break">
                      <span className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-[#fbfaf7] print:ring-white" />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-lg font-semibold leading-snug">{job.role}</h3>
                        <span className="text-sm text-ink-muted">
                          {job.start_date || job.end_date || job.current
                            ? formatDateRange(job.start_date, job.end_date, job.current)
                            : ""}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-ink-soft">
                        {[job.company, job.location].filter(Boolean).join(" · ")}
                      </p>
                      <BulletList text={job.description} className="mt-3 text-ink-soft" />
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {projects.length > 0 && (
              <section>
                <Heading>Projects</Heading>
                <div className="mt-6 grid gap-5 @2xl:grid-cols-2">
                  {projects.map((project, index) => (
                    <article
                      key={index}
                      className="print-avoid-break overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-float"
                    >
                      <div className="aspect-video w-full bg-paper-deep">
                        <ProjectThumb project={project} />
                      </div>
                      <div className="p-5">
                        <h3 className="text-base font-semibold">{project.title}</h3>
                        <p className="mt-1.5 line-clamp-3 text-sm leading-6 text-ink-soft">{project.description}</p>
                        <TechTags tags={project.tech_stack} className="mt-3" tagClassName="border-line bg-paper text-ink-soft" />
                        <ProjectLinks project={project} className="mt-4 text-ink" linkClassName="hover:text-accent" />
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-6 text-xs text-ink-muted">
          <span>
            © {new Date().getFullYear()} {name}
          </span>
          {b.email.trim() && <a href={`mailto:${b.email}`}>{b.email}</a>}
        </footer>
      </div>
    </div>
  );
}
