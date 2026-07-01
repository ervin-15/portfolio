import { designCategories } from "@/lib/site-data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";

export function DesignGallerySection() {
  return (
    <section id="design" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Graphic Design"
            title="A visual gallery for brand and communication assets."
            description="This area is framed for presentation slides, publication materials, certificates, posters, event tarpaulins, social media graphics, and infographics."
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {designCategories.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={index * 0.05}>
                <Card className="group relative min-h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-indigo-500/10 to-transparent opacity-70 transition duration-500 group-hover:opacity-100" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div className="flex justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sky-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                        Placeholder
                      </span>
                    </div>
                    <div className="mt-16 rounded-3xl border border-dashed border-white/10 bg-slate-950/35 p-4">
                      <div className="h-2 w-2/3 rounded-full bg-white/20" />
                      <div className="mt-3 h-2 w-1/2 rounded-full bg-white/10" />
                      <div className="mt-6 h-28 rounded-2xl border border-white/10 bg-white/[0.03]" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                  </div>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
