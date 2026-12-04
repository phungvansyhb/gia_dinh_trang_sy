import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import { SplashCurtain } from "@/components/SplashCurtain";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Voi's Little Corner — Review Sản Phẩm Mẹ & Bé | Gia Đình Trang Sỹ",
    template: "%s | Voi's Little Corner",
  },
  description:
    "Voi's Little Corner (Gia Đình Trang Sỹ) — Chia sẻ trải nghiệm thực tế, đánh giá công tâm các sản phẩm mẹ và bé: bỉm tã, sữa, ăn dặm, xe đẩy và đồ dùng cho mẹ sau sinh.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Voi's Little Corner",
    title: "Voi's Little Corner — Review Sản Phẩm Mẹ & Bé | Gia Đình Trang Sỹ",
    description:
      "Voi's Little Corner (Gia Đình Trang Sỹ) — Chia sẻ trải nghiệm thực tế, đánh giá công tâm các sản phẩm mẹ và bé.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Voi's Little Corner — Review Sản Phẩm Mẹ & Bé | Gia Đình Trang Sỹ",
    description:
      "Chia sẻ trải nghiệm thực tế, đánh giá công tâm các sản phẩm mẹ và bé cùng Gia Đình Trang Sỹ.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-100 text-neutral-950 selection:bg-neutral-950 selection:text-white">
        <SplashCurtain />
        {children}
      </body>
    </html>
  );
}
