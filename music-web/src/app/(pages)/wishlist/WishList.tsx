"use client"

import { SongItem2 } from "@/app/components/Song/SongItem2"
import { authFirebase, dbFirebase } from "@/app/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { onValue, ref } from "firebase/database";
import { useEffect, useState } from "react";

export const WishList = () => {
  const [dataFinal, setDataFinal] = useState<any[]>([]);

  useEffect(() => {
    onAuthStateChanged(authFirebase, (user) => {
      if (user) {
        const userId = user.uid;

        const dataSection1: any[] = [];
        const songRef = ref(dbFirebase, '/songs/');
        onValue(songRef, (items) => {
          items.forEach(item => {
            const key = item.key;
            const data = item.val();
            if (data.wishlist && data.wishlist[userId]) {
              let singer = "";
              for (const singerId of data.singerId) {
                onValue(ref(dbFirebase, '/singers/' + singerId), (itemSinger) => {
                  const dataSinger = itemSinger.val();
                  singer += dataSinger.title + ", ";
                })
              }
              singer = singer.slice(0, -2);

              dataSection1.push({
                id: key,
                image: data.image,
                title: data.title,
                singer: singer,
                listen: data.listen,
                link: `/song/${key}`,
                linkSinger: `/singers/${data.singerId[0]}`,
                audio: data.audio,
                time: "3:36",
                wishlist: data.wishlist
              })

              setDataFinal(dataSection1);
            }
          });
        });
      }
    })
  }, []);


  return (
    <>
      <div className="grid grid-cols-1 gap-[10px]">
        {/* Item */}
        {dataFinal.map((item, index) => (
          <SongItem2
            key={index}
            item={item}
          />
        ))}
      </div>
    </>
  )
}