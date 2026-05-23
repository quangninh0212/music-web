import { ButtonHeart } from "@/app/components/Button/ButtonHeart";
import { ButtonPlay } from "@/app/components/Button/ButtonPlay";
import Link from "next/link";

export const SongItem = (props: { item: any }) => {
  const { item } = props;
  const { image, title, singer, listen, link, linkSinger } = item;

  return (
    <>
      <div className="flex items-center justify-between rounded-[15px] bg-[#212121] p-[10px]" song-id={item.id}>
        <div className="flex items-center gap-[10px] flex-1 min-w-0">
          <div className="w-[76px] h-auto block aspect-[1/1] rounded-[10px] overflow-hidden shrink-0">
            <Link
              href={link}
              className=""
            >
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />
            </Link>
          </div>
          <div className="flex-1 min-w-0">
            <div className="mb-[2px]">
              <Link
                href={link}
                className="font-[600] text-[16px] text-[#FFFFFF] block truncate"
              >
                {title}
              </Link>
            </div>
            <div className="mb-[5px]">
              <Link
                href={linkSinger}
                className="font-[400] text-[12px] text-[#FFFFFF80] block truncate"
              >
                {singer}
              </Link>
            </div>
            <div className="font-[400] text-[12px] text-[#FFFFFF]">
              {listen.toLocaleString()} lượt nghe
            </div>
          </div>
        </div>
        <div className="flex items-center shrink-0">
          <ButtonPlay 
            item={item}
            className="h-[34px] w-[34px] text-[15px] text-[#FFFFFF] rounded-[50%] border border-[#FFFFFF] inline-flex items-center justify-center ml-[10px] cursor-pointer inner-button-play"
          />
          <ButtonHeart 
            item={item} 
            className="h-[34px] w-[34px] text-[14px] text-[#FFFFFF] rounded-[50%] border inline-flex items-center justify-center ml-[10px] cursor-pointer "
          />
        </div>
      </div>
    </>
  )
}