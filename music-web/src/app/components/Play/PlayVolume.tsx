"use client"

import { FaVolumeHigh } from "react-icons/fa6"

export const PlayVolume = () => {
  const handleChange = (event: any) => {
    const elementPlayAudio: any = document.querySelector(".play-audio");
    const elementAudio = elementPlayAudio?.querySelector(".inner-audio");
    const elementVolumeCurrent = elementPlayAudio?.querySelector(".inner-volume .inner-current");
    const elementTotal = event.target;

    const value = parseFloat(elementTotal.value);
    elementAudio.volume = value / 100;
    elementVolumeCurrent.style.width = `${value}%`;
  }

  return (
    <>
      <div className="w-[184px] inline-flex items-center inner-volume">
        <button className="text-[16px] text-[#FFFFFF]">
          <FaVolumeHigh />
        </button>
        <div className="relative ml-[6px] inline-flex items-center">
          <div className="h-[3px] w-[100%] bg-[#00ADEF] rounded-[50px] absolute left-0 top-[0] inner-current"></div>
          <input
            type="range"
            min={0}
            max={100}
            defaultValue={100}
            className="w-full h-[3px] bg-[#FFFFFF0A] rounded-[50px] cursor-pointer appearance-none range-sm inner-total"
            onChange={handleChange}
          />
        </div>
      </div>
    </>
  )
}