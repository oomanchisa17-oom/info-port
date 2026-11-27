import type { Metadata } from "next";
import { Bricolage_Grotesque, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", weight: ["500", "700", "800"] });
const thai = Noto_Sans_Thai({ subsets: ["thai", "latin"], variable: "--font-thai", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "พอร์ตโฟลิโอ | ชื่อของคุณ",
  description: "รวมผลงานดีไซน์และงานสร้างสรรค์",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${display.variable} ${thai.variable}`}>
      <body>{children}</body>
    </html>
  );
}
