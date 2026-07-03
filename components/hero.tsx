"use client";

import { ArrowRight, Download, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { highlights, heroTitles } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/animated-counter";
import { TypingText } from "@/components/typing-text";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      <div className="absolute inset-0 -z-10 bg-hero-radial" />
      <div className="absolute left-1/2 top-0 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-6 lg:pb-24">
        <div className="space-y-6 sm:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for freelance and full-time opportunities
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="space-y-4"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-sky-300">John Ervin Javier</p>
            <h1 className="text-balance max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Building software that keeps business work organized, fast, and usable.
            </h1>
            <div className="max-w-2xl text-lg font-medium text-slate-200 sm:text-xl">
              <TypingText words={heroTitles} />
            </div>
            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              I build ERP systems, business applications, and automation workflows that help teams reduce manual work
              and keep information flowing cleanly across the organization.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <Button href="/resume" className="w-full sm:w-auto">
              <Download className="h-4 w-4" />
              Download Resume
            </Button>
            <Button href="#projects" variant="outline" className="w-full sm:w-auto">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#contact" variant="secondary" className="w-full sm:w-auto">
              <Mail className="h-4 w-4" />
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
            className="grid gap-3 sm:grid-cols-3"
          >
            {highlights.map((item) => (
              <AnimatedCounter key={item.label} value={item.value} suffix={item.suffix} label={item.label} />
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-sky-500/20 via-indigo-500/15 to-transparent blur-2xl" />
          <Card className="relative overflow-hidden p-0">
            <div className="border-b border-white/10 bg-white/5 px-6 py-4">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Portfolio Snapshot</span>
                <span>2026</span>
              </div>
            </div>
            <div className="space-y-6 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/15 to-indigo-500/10 p-5">
                  <p className="text-sm text-slate-300">Primary stack</p>
                  <p className="mt-2 text-xl font-semibold text-white">ERPNext, Laravel, Vue.js</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-300">Focus areas</p>
                  <p className="mt-2 text-xl font-semibold text-white">ERP, APIs, Automation</p>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Working style</p>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                    Reliable delivery
                  </span>
                </div>
                <div className="mt-5 space-y-3">
                  {[
                    "Builds ERP and business systems around real workflows",
                    "Creates responsive interfaces with practical UX decisions",
                    "Keeps integrations maintainable and production-ready"
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-sky-300" />
                      <p className="text-sm leading-6 text-slate-300">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div className="absolute -bottom-6 -left-6 hidden animate-float-slow rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl sm:block">
            <p className="text-xs uppercase tracking-[0.28em] text-sky-300">Focus</p>
            <p className="mt-1 text-sm font-medium text-white">ERP + automation + web apps</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
