import { Title } from "@/app/components/Title/Title";
import { Metadata } from "next";
import Link from "next/dist/client/link";

export const metadata: Metadata = {
  title: "404 Not Found",
  description: "Không tìm thấy trang này",
};

export default function NotFound() {

  return (
    <>
      <Title
        title="404 Not Found"
        className="text-center"
      />
      <p className="text-center font-[500] text-[14px] text-[#FFFFFF] mb-[20px]">
        Trang bạn đang tìm kiếm không tồn tại.
      </p>
      <div className="text-center">
        <Link
          href="/"
          className="inline-block h-[50px] rounded-[6px] bg-[#00ADEF] py-[14px] px-[44px] cursor-pointer text-[16px] font-[700] text-[#FFFFFF]"
        >
          Quay lại trang chủ
        </Link>
      </div>
    </>
  );
}