import type { Metadata, Viewport } from "next";
import { Courier_Prime } from "next/font/google";
import "./globals.css";

// The Al-Isha logotype is a typewriter slab-mono; Courier Prime is its closest web match.
const logoFont = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al-Isha Bali | Home for Spiritual Travelers in Kuta",
  description:
    "Al-Isha Bali is a homey bed and breakfast for spiritual travelers in Kuta, with L'Ayurveda wellness, morning yoga, a vegetarian cafe and healing retreats.",
};

export const viewport: Viewport = {
  themeColor: "#e0284d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={logoFont.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
