import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pencatatan Pengeluaran",
  description: "Pencatatan Pengeluaran - AngelSuicide",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Terapkan tema sebelum paint supaya tidak ada kedip putih. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k="theme-preference",s=localStorage.getItem(k),m=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)"),d=s==="dark"||s==="light"?s==="dark":(m?m.matches:true),e=document.documentElement;e.classList.toggle("dark",d);e.dataset.theme=d?"dark":"light"}catch(_){document.documentElement.classList.add("dark")}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
