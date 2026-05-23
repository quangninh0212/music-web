import { PlayActions } from "@/app/components/Play/PlayActions"
import { PlayInfo } from "@/app/components/Play/PlayInfo"
import { PlayTime } from "@/app/components/Play/PlayTime"
import { PlayVolume } from "@/app/components/Play/PlayVolume"

export const Play = () => {
  return (
    <>
      <div className="bg-[#212121] border-t-[1px] border-[#494949] fixed left-[0px] bottom-[0px] w-full py-[15px] md:py-[20px] z-[999] hidden play-audio">
        <audio
          className="hidden inner-audio"
        >
          <source src="#"/>
        </audio>
        <div className="container mx-auto px-[15px] sm:px-[20px]">
          <div className="flex items-center justify-between gap-[10px] sm:gap-[15px] md:gap-[20px]">
            <PlayInfo />
            <div className="flex-1 flex flex-col mx-[10px] sm:mx-[20px] md:mx-[30px] lg:mx-[66px] min-w-0">
              <PlayActions />
              <PlayTime />
            </div>
            <div className="hidden md:block shrink-0">
              <PlayVolume />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}