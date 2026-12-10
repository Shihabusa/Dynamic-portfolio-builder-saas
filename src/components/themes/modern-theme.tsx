import { Mail } from "lucide-react";
import type { PortfolioData } from "@/lib/validation";
import { formatDateRange, LEVEL_RANK } from "@/lib/format";
import { cn } from "@/lib/cn";
import {
  Avatar,
  BulletList,
  ContactLine,
  displayName,
  ProjectLinks,
  ProjectThumb,
  SocialLinks,
  TechTags,
} from "./shared";

function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-display text-2xl text-accent">{n}</span>
      <h2 className="text-xs font-bold uppercase tracking-[0.24em] text-[#9ba3b0]">{title}</h2>
      <span className="h-px flex-1 bg-[#262c36]" />
    </div>
  );
}

export function ModernTheme({ data }: { data: PortfolioData }) {
  const b = data.basic_info;
  const name = displayName(data);
  const skills = data.skills.filter((s) => s.name.trim());
  const education = data.education.filter((e) => e.degree.trim() || e.institution.trim());
  const projects = data.projects.filter((p) => p.title.trim());
  const hasExperience = data.experience.length > 0;

  return (
    <div
      data-theme="modern"
      className="@container min-h-full bg-[#0f1217] font-sans text-[#eceef2] print:bg-white print:text-ink"
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(55%_70%_at_18%_0%,rgba(242,114,79,0.17),transparent_70%)] print:hidden" />

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-14 @3xl:px-10 @3xl:pt-24">
          <header className="print-avoid-break flex flex-col gap-8 @4xl:flex-row @4xl:items-start @4xl:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#262c36] bg-white/[0.04] px-3 py-1 text-xs font-semibold text-[#9ba3b0]">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {b.location.trim() || "Portfolio"}
              </p>
              <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight @3xl:text-7xl @5xl:text-[88px]">
                {name}
              </h1>
              {b.title.trim() && (
                <p className="mt-4 text-xl font-medium text-accent @3xl:text-2xl">{b.title}</p>
              )}
              {b.bio.trim() && (
                <p className="mt-6 max-w-xl whitespace-pre-line text-[15px] leading-7 text-[#9ba3b0]">
                  {b.bio}
                </p>
              )}
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {b.email.trim() && (
                  <a
                    href={`mailto:${b.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-deep"
                  >
                    <Mail size={15} />
                    Get in touch
                  </a>
                )}
                <SocialLinks socials={b.socials} className="gap-2" itemClassName="border-[#262c36] bg-white/[0.04] text-[#eceef2] hover:border-accent hover:text-accent" />
              </div>
            </div>
            {b.avatar_url.trim() && (
              <Avatar
                src={b.avatar_url}
                name={name}
                className="h-28 w-28 rounded-2xl border border-[#262c36] @4xl:h-36 @4xl:w-36 @4xl:rounded-3xl"
                fallbackClassName="bg-[#161a21] text-[#eceef2]"
              />
            )}
          </header>

          <div className="mt-20 space-y-20">
            {hasExperience && (
              <section>
                <SectionLabel n="01" title="Experience" />
                <ol className="mt-8 grid gap-4 @3xl:grid-cols-2">
                  {data.experience.map((job, index) => (
                    <li
                      key={index}
                      className="print-avoid-break rounded-2xl border border-[#262c36] border-l-2 border-l-accent bg-[#161a21] p-6 transition hover:border-[#3a4250] print:bg-white"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9ba3b0]">
                        {job.start_date || job.end_date || job.current
                          ? formatDateRange(job.start_date, job.end_date, job.current)
                          : " "}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold leading-snug">{job.role}</h3>
                      <p className="text-sm text-[#9ba3b0]">{[job.company, job.location].filter(Boolean).join(" · ")}</p>
                      <BulletList text={job.description} className="mt-4 text-[#c3c9d3]" />
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {projects.length > 0 && (
              <section>
                <SectionLabel n={hasExperience ? "02" : "01"} title="Projects" />
                <div className="mt-8 grid gap-5 @3xl:grid-cols-2 @5xl:grid-cols-3">
                  {projects.map((project, index) => (
                    <article
                      key={index}
                      className="print-avoid-break group overflow-hidden rounded-2xl border border-[#262c36] bg-[#161a21] transition hover:-translate-y-0.5 hover:border-[#3a4250]"
                    >
                      <div className="aspect-video w-full bg-[#0f1217]">
                        <ProjectThumb project={project} className="transition duration-500 group-hover:scale-[1.03]" />
                      </div>
                      <div className="p-5">
                        <h3 className="text-base font-semibold">{project.title}</h3>
                        <p className="mt-1.5 line-clamp-3 text-sm leading-6 text-[#9ba3b0]">{project.description}</p>
                        <TechTags tags={project.tech_stack} className="mt-3" tagClassName="border-[#262c36] bg-white/[0.04] text-[#c3c9d3]" />
                        <ProjectLinks project={project} className="mt-4 text-[#eceef2]" linkClassName="hover:text-accent" />
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <div className="grid gap-14 @4xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              {skills.length > 0 && (
                <section>
                  <SectionLabel n="03" title="Skills" />
                  <ul className="mt-8 grid gap-x-8 gap-y-4 @2xl:grid-cols-2">
                    {skills.map((skill, index) => (
                      <li key={`${skill.name}-${index}`} className="print-avoid-break">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium">{skill.name}</span>
                          {skill.level && <span className="text-xs text-[#9ba3b0]">{skill.level}</span>}
                        </div>
                        {skill.level && (
                          <div className="mt-2 flex gap-1">
                            {[1, 2, 3, 4].map((n) => (
                              <span
                                key={n}
                                className={cn(
                                  "h-1 flex-1 rounded-full",
                                  n <= (LEVEL_RANK[skill.level] ?? 0) ? "bg-accent" : "bg-[#262c36]",
                                )}
                              />
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <SectionLabel n="04" title="Education" />
                <ul className="mt-8 space-y-5">
                  {education.map((item, index) => (
                    <li key={index} className="print-avoid-break">
                      <p className="font-semibold">{item.degree}</p>
                      <p className="text-sm text-[#9ba3b0]">{item.institution}</p>
                      {(item.graduation_year || item.grade) && (
                        <p className="mt-1 text-xs text-accent">
                          {[item.graduation_year, item.grade].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
                {education.length === 0 && <p className="mt-6 text-sm text-[#9ba3b0]">Add education in the dashboard.</p>}
                <ContactLine basic={{ ...b, location: "" }} className="mt-8 border-t border-[#262c36] pt-6 text-[#9ba3b0]" />
              </section>
            </div>
          </div>

          <footer className="mt-20 flex flex-wrap items-center justify-between gap-2 border-t border-[#262c36] pt-6 text-xs text-[#9ba3b0]">
            <span>
              © {new Date().getFullYear()} {name}
            </span>
            <span>Built with Vitae</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
