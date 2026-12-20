import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "MNM.MINHAJ — Software Engineer | Python, TypeScript & Full-Stack Development",
  description:
    "Portfolio of MNM.MINHAJ, Software Engineer and Full Stack Developer specializing in Python, TypeScript, FastAPI, REST APIs, and AI-assisted development.",
  icons: {
    icon: "/profile.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} bg-[#101010] font-sans text-white antialiased selection:bg-[#009e66]/30 selection:text-emerald-200`}
      >
        {children}
      </body>
    </html>
  );
}
