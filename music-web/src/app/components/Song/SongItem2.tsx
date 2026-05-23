import { ButtonHeart } from "@/app/components/Button/ButtonHeart";
import { ButtonPlay } from "@/app/components/Button/ButtonPlay";
import Link from "next/link";

export const SongItem2 = (props: { item: any }) => {
  const { item } = props;
  const { image, title, singer, time, link, linkSinger } = item;

  return (
    <>
      <div
        className="grid grid-cols-[1fr_auto] sm:grid-cols-[1.5fr_1fr_1fr] items-center px-[15px] sm:px-[18px] py-[10px] rounded-[15px] bg-[#212121] backdrop-blur-[10px] gap-[10px]"
        song-id={item.id}
      >
        {/* Left */}
        <div className="flex items-center gap-[12px] min-w-0">
          <ButtonPlay
            item={item}
            className="text-[24px] text-[#FFFFFF] cursor-pointer p-[6px] inner-button-play shrink-0"
          />
          <div className="w-[42px] h-auto aspect-square overflow-hidden rounded-[8px] shrink-0">
            <Link href={link}>
              <img
                src={image}
                alt={title}
                className="h-full w-full object-cover object-center"
              />
            </Link>
          </div>
          <div className="font-[700] text-[14px] text-[#FFFFFF] min-w-0 flex-1">
            <Link href={link} className="block truncate hover:text-[#00ADEF] transition-colors">
              {title}
            </Link>
            <Link href={linkSinger} className="block sm:hidden font-[400] text-[12px] text-[#FFFFFF80] truncate mt-[2px] hover:text-[#00ADEF] transition-colors">
              {singer}
            </Link>
          </div>
        </div>
        
        {/* Center - Hidden on Mobile */}
        <div className="hidden sm:block min-w-0">
          <div className="font-[400] text-[14px] text-[#FFFFFF] truncate">
            <Link href={linkSinger} className="hover:text-[#00ADEF] transition-colors">
              {singer}
            </Link>
          </div>
        </div>
        
        {/* Right */}
        <div className="flex items-center gap-[12px] sm:gap-[18px] justify-end shrink-0">
          <div className="font-[400] text-[14px] text-[#FFFFFF]">
            {time}
          </div>
          <ButtonHeart
            item={item}
            className="text-[20px] text-[#FFFFFF] cursor-pointer rounded-[50%] p-[6px] "
          />
        </div>
      </div>
    </>
  )
}