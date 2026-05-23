import { Section1 } from "@/app/(pages)/search/Section-1";
import { Title } from "@/app/components/Title/Title";

import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Kết quả tìm kiếm",
  description: "Trang kết quả tìm kiếm bài hát của Music Web, nơi bạn có thể khám phá và tìm kiếm các bài hát theo thể loại, nghệ sĩ, hoặc album yêu thích của mình.",
};

export default function SearchPage() {
  

  return (
    <>
      <Title title="Kết Quả Tìm Kiếm" />
      <div className="grid grid-cols-1 gap-[10px]">
        {/* Item */}
        <Suspense>
          <Section1 />
        </Suspense>
      </div>
    </>
  );
}