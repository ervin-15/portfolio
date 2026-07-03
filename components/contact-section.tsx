"use client";

import { ArrowRight, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { contactLinks } from "@/lib/site-data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const subjectValue = String(form.get("subject") ?? "Portfolio inquiry");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(subjectValue || `Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    setStatus("sending");
    window.location.href = `mailto:johnervin15javier@gmail.com?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something useful."
            description="Reach out for ERP work, automation projects, web applications, dashboards, or design support."
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <ScrollReveal>
            <Card className="h-full p-5 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {contactLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                      className="h-full rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-sky-300/30 hover:bg-sky-400/10"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-sky-300">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
                          <p className="mt-1 break-words text-sm leading-6 text-white">{item.value}</p>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/50 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">Why work together</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  I focus on practical software that improves how teams work. Expect clear communication, careful
                  implementation, and a UI that feels polished without being overdesigned.
                </p>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <Card className="h-full p-5 sm:p-6">
              <form className="grid gap-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input name="name" placeholder="Your name" required />
                  <Input type="email" name="email" placeholder="Email address" required />
                </div>
                <Input name="subject" placeholder="Subject" defaultValue="Portfolio inquiry" />
                <Textarea name="message" placeholder="Tell me about your project..." required />
                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Button type="submit" className="min-w-40 w-full sm:w-auto" disabled={status === "sending"}>
                    <Send className="h-4 w-4" />
                    {status === "sending" ? "Opening mail app..." : "Send Message"}
                  </Button>
                  <Button href="mailto:johnervin15javier@gmail.com" variant="outline" className="w-full sm:w-auto">
                    <ArrowRight className="h-4 w-4" />
                    Email directly
                  </Button>
                  {status === "sent" ? (
                    <span className="text-sm text-emerald-300">Message handoff prepared.</span>
                  ) : null}
                </div>
              </form>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
