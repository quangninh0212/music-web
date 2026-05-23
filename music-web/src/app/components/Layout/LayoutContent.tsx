"use client"

import { useState, Suspense } from "react";
import { Sider } from "@/app/components/Sider/Sider";
import { Search } from "@/app/components/Search/Search";

export const LayoutContent = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex items-start gap-[20px] relative">
      {/* Sider container (hidden on mobile, drawer-style) */}
      <div 
        className={`
          fixed lg:sticky top-0 left-0 h-screen w-[280px] z-[1000] transition-transform duration-300 bg-[#212121] lg:bg-transparent shrink-0
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <Sider onClose={() => setIsSidebarOpen(false)} />
      </div>

      {/* Backdrop for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-[#00000080] z-[998] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 min-w-0 px-[15px] sm:px-[20px] lg:px-0">
        <Suspense fallback={<div className="h-[70px] bg-[#212121] rounded-[50px] mt-[20px]" />}>
          <Search onToggleMenu={() => setIsSidebarOpen(!isSidebarOpen)} />
        </Suspense>
        <main className="mt-[20px] md:mt-[30px] mb-[150px]">
          {children}
        </main>
      </div>
    </div>
  );
};
