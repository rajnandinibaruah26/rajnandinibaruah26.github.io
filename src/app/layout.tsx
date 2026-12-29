import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Rajnandini Baruah — Interactive ML & Systems Portfolio",
  description:
    "B.Tech CCE student at Manipal University Jaipur crafting GenAI, ML, DL, computer vision, and reliable backend systems.",
  openGraph: {
    title: "Rajnandini Baruah — GenAI, ML & Systems Portfolio",
    description:
      "Interactive architecture blueprints, IEEE ICICAIEECE 2027 co-authored research, and registered software IP.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="dot-bg font-sans antialiased selection:bg-blush-100 selection:text-blush-900">
        {children}
      </body>
    </html>
  );
}
