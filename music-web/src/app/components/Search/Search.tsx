"use client"

import { useRouter, useSearchParams } from "next/navigation";
import { IoSearch, IoMenu } from "react-icons/io5";

export const Search = (props: { onToggleMenu?: () => void }) => {
  const { onToggleMenu } = props;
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
        className="bg-[#212121] rounded-[50px] mt-[20px] sticky top-[20px] z-[999] px-[20px] py-[12px] md:px-[30px] md:py-[15px] flex items-center"
        onSubmit={handleSearch}
      >
        {onToggleMenu && (
          <button
            type="button"
            className="text-[26px] text-[#FFFFFF] mr-[15px] cursor-pointer lg:hidden flex items-center justify-center"
            onClick={onToggleMenu}
            title="Mở menu"
          >
            <IoMenu />
          </button>
        )}
        <input 
          type="text"
          name="keyword"
          placeholder="Tìm kiếm..."
          className="outline-none font-[600] text-[15px] md:text-[16px] text-[#FFFFFF] order-2 flex-1 bg-transparent"
          defaultValue={defaultKeyword}
        />
        <button
          className="text-[22px] text-[#FFFFFF] order-1 mr-[15px] md:mr-[20px] cursor-pointer"
          type="submit"
        >
          <IoSearch />
        </button>
      </form>
    </>
  )
}