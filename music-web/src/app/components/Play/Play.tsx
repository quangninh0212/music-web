import { PlayActions } from "@/app/components/Play/PlayActions"
import { PlayInfo } from "@/app/components/Play/PlayInfo"
import { PlayTime } from "@/app/components/Play/PlayTime"
import { PlayVolume } from "@/app/components/Play/PlayVolume"

export const Play = () => {
  return (
    <>
      <div className="bg-[#212121] border-t-[1px] border-[#494949] fixed left-[0px] bottom-[0px] w-full py-[20px] z-[999] hidden play-audio">
        <audio
          className="hidden inner-audio"
        >
          <source src="#"/>
        </audio>
        <div className="container mx-auto">
          <div className="flex items-center">
            <PlayInfo />
            <div className="flex-1 mx-[66px]">
              <PlayActions />
              <PlayTime />
            </div>
            <PlayVolume />
          </div>
        </div>
      </div>
    </>
  )
}