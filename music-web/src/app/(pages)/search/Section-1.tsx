"use client"

import { dbFirebase } from "@/app/firebaseConfig";
import { get, onValue, ref, set } from "@firebase/database";
import { SongItem2 } from "@/app/components/Song/SongItem2";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export const Section1 = () => {
  const searchParams = useSearchParams();
  const [dataFinal, setDataFinal] = useState<any>(null);
  const defaultKeyword = searchParams.get("keyword") || "";

  useEffect(() => {
    const dataSection1: any[] = [];

    const fetchData = async () => {
      const items = await get(ref(dbFirebase, '/songs/'));
      items.forEach(item => {
        const key = item.key;
        const data = item.val();

        if (data.title.toLowerCase().includes(defaultKeyword.toLowerCase())) {
          dataSection1.push({
            id: key,
            image: data.image,
            title: data.title,
            singerId: data.singerId,
            time: "3:36",
            link: `/song/${key}`,
            linkSinger: `/singers/${data.singerId[0]}`,
            audio: data.audio
          })
        }
      })

      for (const item of dataSection1) {
        let singer = "";
        for (const singerId of item.singerId) {
          const itemSinger = await get(ref(dbFirebase, '/singers/' + singerId));
          singer += itemSinger.val().title + ", ";
        }
        item.singer = singer.slice(0, -2);
      }
      setDataFinal(dataSection1);
    }

    fetchData();
  }, [defaultKeyword]);


  return (
    <>
      {dataFinal && (
        dataFinal.map((item: any, index: number) => (
          <SongItem2
            key={index}
            item={item}
          />
        ))
      )}
    </>
  )
}