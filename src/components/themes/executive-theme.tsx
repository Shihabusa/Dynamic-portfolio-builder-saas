import type { PortfolioData } from "@/lib/validation";
import { formatDateRange } from "@/lib/format";
import {
  Avatar,
  BulletList,
  ContactLine,
  displayName,
  ProjectLinks,
  ProjectThumb,
  SocialLinks,
} from "./shared";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="print-avoid-break">
      <div className="flex items-center gap-4">
        <h2 className="shrink-0 font-display text-2xl text-[#10263d]">{title}</h2>
        <span className="h-px flex-1 bg-[#d8c08a]/70" />
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function ExecutiveTheme({ data }: { data: PortfolioData }) {
  const b = data.basic_info;
  const name = displayName(data);
  const skills = data.skills.filter((s) => s.name.trim());
  const education = data.education.filter((e) => e.degree.trim() || e.institution.trim());
  const projects = data.projects.filter((p) => p.title.trim());

  return (
    <div data-theme="executive" className="@container min-h-full bg-white font-sans text-[#1b2430]">
      <div className="bg-[#10263d] text-white print:border-b-2 print:border-[#10263d] print:bg-white">
        <div className="mx-auto w-full max-w-4xl px-6 py-12 @3xl:px-10 @3xl:py-16">
          <div className="flex flex-col gap-8 @3xl:flex-row @3xl:items-start @3xl:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d8c08a] print:text-[#8a6d1f]">
                Curriculum Vitae
              </p>
              <h1 className="mt-3 font-display text-5xl leading-none @3xl:text-6xl print:text-[#10263d]">{name}</h1>
              {b.title.trim() && (
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-white/80 print:text-[#1b2430]">
                  {b.title}
                </p>
              )}
              <ContactLine
                basic={b}
                className="mt-6 text-white/75 print:text-[#1b2430]"
              />
            </div>
            <div className="flex shrink-0 flex-col items-start gap-4 @3xl:items-end">
              {b.avatar_url.trim() && (
                <Avatar
                  src={b.avatar_url}
                  name={name}
                  className="h-24 w-24 rounded-full border-2 border-[#d8c08a]/70"
                  fallbackClassName="bg-white/10 text-white"
                />
              )}
              <SocialLinks
                socials={b.socials}
                className="justify-start @3xl:justify-end"
                itemClassName="border-white/20 text-white/85 hover:border-[#d8c08a] hover:text-[#d8c08a] print:border-[#1b2430] print:text-[#1b2430]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-4xl space-y-12 px-6 py-12 @3xl:px-10 @3xl:py-16">
        {b.bio.trim() && (
          <Section title="Profile">
            <p className="whitespace-pre-line text-[15px] leading-7 text-[#3b4655]">{b.bio}</p>
          </Section>
        )}

        {skills.length > 0 && (
          <Section title="Core Competencies">
            <ul className="grid gap-x-8 gap-y-2 @2xl:grid-cols-2 @4xl:grid-cols-3">
              {skills.map((skill, index) => (
                <li key={`${skill.name}-${index}`} className="flex items-baseline gap-2 text-sm">
                  <span className="h-1.5 w-1.5 shrink-0 translate-y-[-1px] bg-[#b8892b]" />
                  <span className="font-medium">{skill.name}</span>
                  {skill.level && <span className="text-xs text-[#6b7585]">· {skill.level}</span>}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {data.experience.length > 0 && (
          <Section title="Professional Experience">
            <ol className="space-y-7">
              {data.experience.map((job, index) => (
                <li key={index} className="grid gap-1 @2xl:grid-cols-[150px_minmax(0,1fr)] @2xl:gap-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8a6d1f]">
                    {job.start_date || job.end_date || job.current
                      ? formatDateRange(job.start_date, job.end_date, job.current)
                      : ""}
                  </p>
                  <div>
                    <h3 className="text-base font-bold text-[#10263d]">{job.role}</h3>
                    <p className="text-sm font-medium text-[#3b4655]">
                      {[job.company, job.location].filter(Boolean).join(" · ")}
                    </p>
                    <BulletList text={job.description} className="mt-2 text-[#3b4655]" markerClassName="bg-[#b8892b] opacity-100" />
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {projects.length > 0 && (
          <Section title="Selected Projects">
            <div className="grid gap-5 @3xl:grid-cols-3">
              {projects.map((project, index) => (
                <article key={index} className="overflow-hidden rounded-lg border border-[#e3e6eb]">
                  <div className="aspect-video w-full bg-[#f3f5f8]">
                    <ProjectThumb project={project} />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#10263d]">{project.title}</h3>
                    <p className="mt-1 line-clamp-3 text-[13px] leading-5 text-[#3b4655]">{project.description}</p>
                    <ProjectLinks project={project} className="mt-3 text-[#10263d]" linkClassName="text-[13px] hover:text-[#8a6d1f]" />
                  </div>
                </article>
              ))}
            </div>
          </Section>
        )}

        {education.length > 0 && (
          <Section title="Education">
            <ul className="space-y-4">
              {education.map((item, index) => (
                <li key={index} className="grid gap-1 @2xl:grid-cols-[150px_minmax(0,1fr)] @2xl:gap-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8a6d1f]">
                    {item.graduation_year}
                  </p>
                  <div>
                    <p className="text-sm font-bold text-[#10263d]">{item.degree}</p>
                    <p className="text-sm text-[#3b4655]">
                      {[item.institution, item.grade].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>

      <footer className="border-t border-[#e3e6eb] bg-[#f7f8fa]">
        <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-2 px-6 py-5 text-xs text-[#6b7585] @3xl:px-10">
          <span>
            © {new Date().getFullYear()} {name}
          </span>
          {b.email.trim() && <a href={`mailto:${b.email}`}>{b.email}</a>}
        </div>
      </footer>
    </div>
  );
}
