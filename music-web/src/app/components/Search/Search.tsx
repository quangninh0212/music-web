"use client"

import { useRouter, useSearchParams } from "next/navigation";
import { IoSearch } from "react-icons/io5";

export const Search = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSearch = (event: any) => {
    event.preventDefault();
    const keyword = event.target.keyword.value;
    router.push(`/search?keyword=${keyword}`);
  }

  const defaultKeyword = searchParams.get("keyword") || "";

  return (
    <>
      <form
        action="" 
        className="bg-[#212121] rounded-[50px] mt-[20px] sticky top-[20px] left-[20px] z-[999] px-[30px] py-[15px] flex items-center"
        onSubmit={handleSearch}
      >
        <input 
          type="text"
          name="keyword"
          placeholder="Tìm kiếm..."
          className="outline-none font-[600] text-[16px] text-[#FFFFFF] order-2 flex-1"
          defaultValue={defaultKeyword}
        />
        <button
          className="text-[22px] text-[#FFFFFF] order-1 mr-[20px] cursor-pointer"
          type="submit"
        >
          <IoSearch />
        </button>
      </form>
    </>
  )
}