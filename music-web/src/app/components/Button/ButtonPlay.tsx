"use client"

import { FaPlay } from "react-icons/fa6";

export const ButtonPlay = (props: any) => {
  const { item, className } = props;

  const handlePlay = () => {
    // Phát nhạc
    const audio = item.audio;

    const elementPlayAudio: any = document.querySelector(".play-audio");
    const elementAudio = elementPlayAudio?.querySelector(".inner-audio");
    const elementSource = elementAudio?.querySelector("source");
    if (elementSource) {
      elementSource.setAttribute("src", audio);
    }
    if (elementAudio) {
      elementAudio.load();
      elementAudio.play();
    }

    // Hiển thị khối play
    elementPlayAudio?.classList.remove("hidden");

    // Hiển thị ảnh
    const elementImage = elementPlayAudio.querySelector(".inner-image");
    elementImage.src = item.image;
    elementImage.alt = item.title;

    // Hiển thị tên bài hát
    const elementTitle = elementPlayAudio.querySelector(".inner-title");
    elementTitle.innerHTML = item.title;
    elementTitle.title = item.title;

    // Hiển thị tên ca sĩ
    const elementSinger = elementPlayAudio.querySelector(".inner-singer");
    elementSinger.innerHTML = item.singer;
    elementSinger.title = item.singer;

    // Hiển thị nút pause
    const elementButtonPlay = elementPlayAudio.querySelector(".inner-button-play");
    elementButtonPlay?.classList.add("play");

    // Lấy ra thời gian tổng của bài hát
    const elementPlayTimeCurrent = elementPlayAudio.querySelector(".inner-current");
    const elementPlayTimeTotal = elementPlayAudio.querySelector(".inner-total");

    elementAudio.onloadedmetadata = () => {
      const totalTime = elementAudio.duration;
      elementPlayTimeTotal.max = totalTime;
      
      // Lấy ra thời gian hiện tại của bài hát
      elementAudio.ontimeupdate = () => {
        const currentTime = elementAudio.currentTime;
        const percent = (currentTime / totalTime) * 100;
        elementPlayTimeCurrent.style.width = `${percent}%`;
        elementPlayTimeTotal.value = currentTime;
      }
    };

    // Xóa class active của bài hát đang phát trước đó
    const elementSongOld = document.querySelector("[song-id].active");
    if(elementSongOld) {
      elementSongOld.classList.remove("active");
    }

    // Thêm class active cho bài hát đang phát
    const elementSong = document.querySelector(`[song-id="${item.id}"]`);
    elementSong?.classList.add("active");

  }

  return (
    <>
      <button
        className={className}
        onClick={handlePlay}
      >
        <FaPlay className="translate-x-[1px]" />
      </button>
    </>
  )
}