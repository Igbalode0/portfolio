import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/data";
import { Analytics } from "@vercel/analytics/next";

const title = `${SITE.shortName} — ${SITE.roles[0]}`;
const description = SITE.tagline;

export const metadata: Metadata = {
  metadataBase: new URL("https://emmanuelgesa.com"),
  title: {
    default: title,
    template: `%s — ${SITE.shortName}`,
  },
  description,
  keywords: [
    "Emmanuel Gesa",
    "Digital Product Builder",
    "Web Developer",
    "Product Designer",
    "UI/UX Designer",
    "Nigeria",
    "Portfolio",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: SITE.shortName,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
  width: "device-width",
  initialScale: 1,
};

/* Set theme before paint to avoid a flash of the wrong mode. */
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('eg-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = stored ? stored === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="grain">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
