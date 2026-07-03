import { Inter, Space_Grotesk } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  metadataBase: new URL("https://johnervinjavier.com"),
  title: {
    default: "John Ervin Javier | Portfolio",
    template: "%s | John Ervin Javier"
  },
  description:
    "Portfolio of John Ervin Javier, a computer programmer focused on ERPNext, Frappe Framework, automation, and full-stack web development.",
  applicationName: "John Ervin Javier Portfolio",
  keywords: [
    "John Ervin Javier",
    "Portfolio",
    "Computer Programmer",
    "ERPNext",
    "Frappe Framework",
    "Laravel",
    "Vue.js",
    "n8n",
    "MySQL",
    "MariaDB"
  ],
  authors: [{ name: "John Ervin Javier" }],
  openGraph: {
    title: "John Ervin Javier | Portfolio",
    description:
      "Modern portfolio for ERP customization, workflow automation, full-stack web applications, and business systems.",
    url: "/",
    siteName: "John Ervin Javier Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "John Ervin Javier portfolio preview"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "John Ervin Javier | Portfolio",
    description:
      "Modern portfolio for ERP customization, workflow automation, full-stack web applications, and business systems.",
    images: ["/og-image.svg"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-background text-foreground antialiased`}>
        <Providers>
          <div className="relative min-h-screen overflow-x-clip bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15),transparent_28%),radial-gradient(circle_at_bottom,rgba(79,70,229,0.12),transparent_22%)]">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
