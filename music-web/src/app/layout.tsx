import type { Metadata } from "next";
import "./globals.css";
import { LayoutContent } from "@/app/components/Layout/LayoutContent";
import { Play } from "@/app/components/Play/Play";

export const metadata: Metadata = {
  title: "Project 5 - Music Web",
  description: "Project nghe nhạc trực tuyến với Next.js và TypeScript",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="bg-[#292929]">
        <div className="container mx-auto">
          <LayoutContent>
            {children}
          </LayoutContent>
        </div>
        <Play />
      </body>
    </html>
  );
}
