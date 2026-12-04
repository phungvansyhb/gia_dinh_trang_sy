import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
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

export const metadata: Metadata = {
  title: {
    default: "Gia Đình Trang Sỹ — Review Sản Phẩm Mẹ & Bé Trung Thực",
    template: "%s | Gia Đình Trang Sỹ",
  },
  description:
    "Chia sẻ trải nghiệm thực tế, đánh giá công tâm các sản phẩm mẹ và bé: bỉm tã, sữa, ăn dặm, xe đẩy và đồ dùng cho mẹ sau sinh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-100 text-neutral-950 selection:bg-neutral-950 selection:text-white">
        {children}
      </body>
    </html>
  );
}
