import { experienceEntries } from "@/lib/site-data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Experience"
            title="A timeline of internships, academic projects, and production work."
            description="From university systems and research projects to ERP and automation work in production environments, the focus has stayed on reliable delivery, clear user experiences, and practical support for business users."
          />
        </ScrollReveal>

        <div className="relative mt-12 space-y-6">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-sky-400/80 via-indigo-400/40 to-transparent lg:block" />

          {experienceEntries.map((entry, index) => {
            const Icon = entry.icon;
            return (
              <ScrollReveal key={entry.role} delay={index * 0.08}>
                <div className="grid gap-4 lg:grid-cols-[1fr_3fr] lg:gap-8">
                  <div className="relative flex items-start gap-4 lg:pl-0">
                    <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sky-300 shadow-glow lg:flex">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="pt-0 lg:pt-1">
                      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">
                        {entry.type}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">{entry.role}</h3>
                      <p className="mt-1 text-sm text-slate-400">{entry.company}</p>
                      <p className="mt-3 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                        {entry.period}
                      </p>
                    </div>
                  </div>

                  <Card className="relative">
                    <div className="absolute left-[-1.15rem] top-8 hidden h-4 w-4 rounded-full border border-sky-400/40 bg-sky-400 lg:block" />
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 text-sky-200">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">{entry.company}</p>
                        <h4 className="text-xl font-semibold text-white">{entry.role}</h4>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {entry.responsibilities.map((item) => (
                        <div
                          key={item}
                          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-6 text-slate-300"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
