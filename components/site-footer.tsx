import Link from "next/link";
import { navigation, socialLinks } from "@/lib/site-data";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 lg:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-semibold text-white">John Ervin Javier</p>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-400">
              Computer programmer focused on ERP systems, workflow automation, full-stack web applications, and
              practical UI/UX.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((item) => (
              <Button key={item.label} href={item.href} variant="outline" size="sm" external>
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">&copy; 2026 John Ervin Javier. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
