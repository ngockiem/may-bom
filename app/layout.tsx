import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import DemoNotice from "@/components/DemoNotice";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://may-bom.nklamweb.com"),
  title: {
    default: "Tân Điền — Bơm Nước Nông Nghiệp Cao Cấp",
    template: "%s — Tân Điền",
  },
  description:
    "Cửa hàng máy bơm nước nông nghiệp chính hãng Tân Điền: bơm chìm giếng khoan, bơm ly tâm gang tưới béc, đẩy đồi áp cao, thoát lũ và tủ bảo vệ động cơ 100% dây đồng. Bảo hành 24 tháng.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Tân Điền Hydro",
    title: "Tân Điền — Bơm Nước Nông Nghiệp Cao Cấp",
    description:
      "Chuyên máy bơm nước nông nghiệp chính hãng 100% dây đồng 180°C, chạy thử cột áp thực tế trước khi giao, đổi mới 1-1 trong 30 ngày, bảo hành 24 tháng.",
    images: [
      {
        url: "/images/heromaineditorial.webp",
        width: 1200,
        height: 675,
        alt: "Máy bơm nước nông nghiệp Tân Điền chính hãng",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tân Điền — Bơm Nước Nông Nghiệp Cao Cấp",
    description:
      "Cửa hàng máy bơm nông nghiệp chính hãng Tân Điền tại 248 Quốc lộ 13, Dĩ An, TP.HCM. Bảo hành 24 tháng.",
    images: ["/images/heromaineditorial.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${plusJakartaSans.variable} ${inter.variable} ${beVietnamPro.variable}`}
    >
      <body
        id="top"
        className="bg-canvas text-on-canvas font-body antialiased overflow-x-clip"
      >
        <SmoothScrollProvider>
          <div className="min-h-screen flex flex-col bg-canvas">
            <DemoNotice />
            <Header />
            <main className="flex-1 w-full">{children}</main>
            <Footer />
          </div>
          <FloatingActions />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
