import type { Metadata } from "next";
import "./globals.css";
import { Sider } from "@/app/components/Sider/Sider";
import { Search } from "@/app/components/Search/Search";
import { Play } from "@/app/components/Play/Play";
import { Suspense } from "react";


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
          <div className="flex items-start gap-[20px]">
            <div className="w-[280px]">
              <Sider />
            </div>
            <div className="flex-1">
              <Suspense>
                <Search />
              </Suspense>
              <main className="mt-[30px] mb-[150px]">
                {children}
              </main>
            </div>
          </div>
        </div>
        <Play />
      </body>
    </html>
  );
}
