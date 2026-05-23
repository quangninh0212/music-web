"use client"

import { FaBackwardStep, FaForwardStep, FaPause, FaPlay } from "react-icons/fa6"

export const PlayActions = () => {
  const handlePlay = () => {
    const elementPlayAudio: any = document.querySelector(".play-audio");
    const elementAudio = elementPlayAudio?.querySelector(".inner-audio");
    const elementButtonPlay = elementPlayAudio.querySelector(".inner-button-play");
    if(elementButtonPlay.classList.contains("play")) {
      elementButtonPlay.classList.remove("play");
      elementAudio.pause();
    }
    else {
      elementButtonPlay.classList.add("play");
      elementAudio.play();
    }
  }

  const handleNext = () => {
    const currentSong = document.querySelector("[song-id].active");
    if(currentSong) {
      const nextSong = currentSong.nextElementSibling;
      if(nextSong) {
        const buttonPlay: any = nextSong.querySelector(".inner-button-play");
        buttonPlay.click();
      }
    }
  }

  const handlePrev = () => {
    const currentSong = document.querySelector("[song-id].active");
    if(currentSong) {
      const prevSong = currentSong.previousElementSibling;
      if(prevSong) {
        const buttonPlay: any = prevSong.querySelector(".inner-button-play");
        buttonPlay.click();
      }
    }
  }

  return (
    <>
      <div className="flex items-center justify-center">
        <button className="text-[16px] text-[#FFFFFF] cursor-pointer" onClick={handlePrev}>
          <FaBackwardStep />
        </button>
        <button 
          className="text-[16px] text-[#FFFFFF] w-[32px] h-[32px] rounded-[50%] bg-[#00ADEF] inline-flex items-center justify-center mx-[15px] sm:mx-[30px] md:mx-[42px] inner-button-play cursor-pointer"
          onClick={handlePlay}
        >
          <FaPlay className="inner-icon-play"/>
          <FaPause className="inner-icon-pause" />
        </button>
        <button className="text-[16px] text-[#FFFFFF] cursor-pointer" onClick={handleNext}>
          <FaForwardStep />
        </button>
      </div>
    </>
  )
}