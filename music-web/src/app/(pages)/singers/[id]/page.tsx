import { CardInfo } from "@/app/components/Card/CardInfo";
import { SongItem2 } from "@/app/components/Song/SongItem2";
import { Title } from "@/app/components/Title/Title";
import { dbFirebase } from "@/app/firebaseConfig";
import { get, ref } from "firebase/database";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chi tiết ca sĩ",
  description: "Trang chi tiết ca sĩ của Music Web, nơi bạn có thể khám phá và tìm kiếm các ca sĩ yêu thích của mình.",
};

export default async function SingerDetailPage(props: any) {
  const { id } = await props.params;
  
  let dataFinal: any = {};
  const singerSnapshot = await get(ref(dbFirebase, '/singers/' + id));
  if (singerSnapshot.exists()) {
    dataFinal = singerSnapshot.val();
  }

  const dataSection2: any[] = [];
  const songSnapshot = await get(ref(dbFirebase, '/songs/'));
  if (songSnapshot.exists()) {
    const songs: any[] = [];
    songSnapshot.forEach(item => {
      songs.push({ key: item.key, data: item.val() });
    });

    for (const item of songs) {
      const key = item.key;
      const data = item.data;
      if (data.singerId && Array.isArray(data.singerId) && data.singerId.includes(id)) {
        let singer = "";
        for (const singerId of data.singerId) {
          const singerSnapshot = await get(ref(dbFirebase, '/singers/' + singerId));
          if (singerSnapshot.exists()) {
            const dataSinger = singerSnapshot.val();
            singer += dataSinger.title + ", ";
          }
        }
        singer = singer.slice(0, -2);

        dataSection2.push({
          id: key,
          image: data.image,
          title: data.title,
          singer: singer,
          time: "3:36",
          link: `/song/${key}`,
          linkSinger: `/singers/${data.singerId[0]}`,
          audio: data.audio,
          wishlist: data.wishlist
        });
      }
    }
  }

  return (
    <>
      <CardInfo
        image={dataFinal.image}
        title={dataFinal.title}
        description={dataFinal.description}
      />
      <Title title="Danh Sách Bài Hát" />
      <div className="grid grid-cols-1 gap-[10px]">
        {/* Item */}
        {dataSection2.map((item, index) => (
          <SongItem2
            key={index}
            item={item}
          />
        ))}
      </div>
    </>
  );
}
