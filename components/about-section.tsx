import { aboutBullets } from "@/lib/site-data";
import { Card } from "@/components/ui/card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <ScrollReveal>
          <SectionHeading
            eyebrow="About Me"
            title="A practical builder for business software and digital design."
            description="I graduated with a Bachelor of Science in Information Technology from Cavite State University and have built my career around solving real business problems with software, automation, and thoughtful interfaces."
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ScrollReveal>
            <Card className="h-full">
              <p className="text-base leading-8 text-slate-300">
                I work across ERP Development, Frappe Framework, ERPNext customization, full stack web development,
                workflow automation, REST API integration, database design, business process automation, UI/UX design,
                and graphic design.
              </p>
              <p className="mt-5 text-base leading-8 text-slate-300">
                My approach is grounded in practical outcomes: reducing manual work, improving visibility, and
                delivering software that teams actually want to use. I enjoy learning new tools and frameworks when
                they solve a real problem and create a better workflow.
              </p>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <Card className="h-full">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Core Strengths</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {aboutBullets.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-300/30 hover:bg-sky-400/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
