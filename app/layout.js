import { Outfit } from "next/font/google";
import "./globals.css";
import { siteUrl } from "./site-url";
import Script from "next/script";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammad Azan Ali (Azan Ali Dev) | Full-Stack Developer",
    template: "%s | Muhammad Azan Ali (Azan Ali Dev)",
  },
  description:
    "Official portfolio of Muhammad Azan Ali (Azan Ali Dev) — Full-Stack Developer in Pakistan building React, Next.js, Node.js, MongoDB, and Electron desktop applications.",
  applicationName: "Muhammad Azan Ali Portfolio",
  keywords: [
    "Azan Ali Dev",
    "azan ali dev",
    "Muhammad Azan Ali",
    "Azan Ali",
    "Azan Dev",
    "Azandotdevpages",
    "muhammadazanali.pages.dev",
    "full-stack developer Pakistan",
    "software engineer Pakistan",
    "MERN stack developer",
    "Next.js developer Pakistan",
    "React developer",
    "Node.js developer",
    "Electron desktop developer",
  ],
  authors: [{ name: "Muhammad Azan Ali", url: siteUrl }],
  creator: "Muhammad Azan Ali",
  publisher: "Muhammad Azan Ali",
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteUrl || undefined,
    siteName: "Muhammad Azan Ali — Azan Ali Dev",
    title: "Muhammad Azan Ali (Azan Ali Dev) | Full-Stack Developer",
    description:
      "Portfolio of Muhammad Azan Ali (Azan Ali Dev): production web apps, backend APIs, and offline desktop software built with React, Next.js, Node.js, and Electron.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, type: "image/png", alt: "Muhammad Azan Ali (Azan Ali Dev) — Full-Stack Developer Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Azan Ali (Azan Ali Dev) | Full-Stack Developer",
    description:
      "Full-Stack Developer in Pakistan building scalable React, Next.js, Node.js, and Electron applications.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: '0nwWqbxpimLV-LwFZ77E_ZvhrPpGgfLdMpvgqTXObCY',
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammad Azan Ali",
    alternateName: ["Azan Ali", "Azan Ali Dev", "azan ali dev", "Azan Dev"],
    url: siteUrl,
    email: "mailto:work.azan.dev@gmail.com",
    image: `${siteUrl}/opengraph-image`,
    sameAs: [
      "https://github.com/Azan-Aly",
      "https://www.linkedin.com/in/azanaly/",
      "https://facebook.com/mr.azanaly",
      "https://www.instagram.com/mr.azan_aly"
    ],
    jobTitle: "Full-Stack Developer",
    worksFor: {
      "@type": "Organization",
      name: "Self-Employed"
    },
    description: "Muhammad Azan Ali (Azan Ali Dev) is a Pakistan-based full-stack developer building web applications, APIs, and offline desktop software with React, Next.js, Node.js, MongoDB, and Electron."
  };

  return (
    <html
      lang="en" suppressHydrationWarning data-scroll-behavior="smooth"
      className={`${outfit.variable} h-full antialiased overflow-x-hidden leading-8 scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body id="top" className="min-h-full flex flex-col bg-white text-slate-900 dark:bg-[#09090b] dark:text-zinc-100">
        <Script id="theme-initializer" strategy="beforeInteractive">
          {`
            (function() {
              try{
                const saved = localStorage.getItem("theme");
                const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
                const initial = saved || system;
                if(initial === 'dark') document.documentElement.classList.add('dark');
              } catch (e){}
            })();
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
