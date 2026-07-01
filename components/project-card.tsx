import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
};

export function ProjectCard({ title, description, technologies, accent, icon: Icon }: ProjectCardProps) {
  return (
    <Card className="group overflow-hidden p-0">
      <div className={cn("relative min-h-48 overflow-hidden bg-gradient-to-br p-6", accent)}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_32%)]" />
        <div className="relative flex h-full items-start justify-between">
          <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-3 backdrop-blur-sm">
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80">
            Screenshot placeholder
          </div>
        </div>
        <div className="relative mt-10 rounded-[1.75rem] border border-white/10 bg-slate-950/45 p-4 backdrop-blur-md">
          <div className="space-y-2">
            <div className="h-2 w-20 rounded-full bg-white/20" />
            <div className="h-2 w-28 rounded-full bg-white/10" />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="h-16 rounded-2xl bg-white/10" />
              <div className="h-16 rounded-2xl bg-white/5" />
              <div className="h-16 rounded-2xl bg-white/10" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span key={technology} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
              {technology}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button href="https://github.com/" variant="outline" size="sm" external>
            GitHub
            <ArrowUpRight className="h-4 w-4" />
          </Button>
          <Button href="https://example.com" variant="secondary" size="sm" external>
            Live Demo
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
