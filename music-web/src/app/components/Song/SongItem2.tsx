import { ButtonHeart } from "@/app/components/Button/ButtonHeart";
import { ButtonPlay } from "@/app/components/Button/ButtonPlay";
import Link from "next/link";
import { IoMdHeartEmpty } from "react-icons/io";

export const SongItem2 = (props: { item: any }) => {
  const { item } = props;
  const { image, title, singer, time, link, linkSinger, audio } = item;

  return (
    <>
      <div
        className="grid grid-cols-[1fr_auto_1fr] items-center px-[18px] py-[10px] rounded-[15px] bg-[#212121] backdrop-blur-[10px]"
        song-id={item.id}
      >
        {/* Left */}
        <div className="flex items-center gap-[12px]">
          <ButtonPlay
            item={item}
            className="text-[24px] text-[#FFFFFF] cursor-pointer p-[6px] inner-button-play"
          />
          <div className="w-[42px] h-auto aspect-square overflow-hidden rounded-[8px]">
            <Link href={link}>
              <img
                src={image}
                alt={title}
                className="h-full w-full object-cover object-center"
              />
            </Link>
          </div>
          <div className="font-[700] text-[14px] text-[#FFFFFF]">
            <Link href={link}>
              {title}
            </Link>
          </div>
        </div>
        {/* Center */}
        <div className="">
          <div className="font-[400] text-[14px] text-[#FFFFFF]">
            <Link href={linkSinger}>
              {singer}
            </Link>
          </div>
        </div>
        {/* Right */}
        <div className="flex items-center gap-[18px] justify-end">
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