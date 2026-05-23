import { CardInfo } from "@/app/components/Card/CardInfo";
import { SongItem2 } from "@/app/components/Song/SongItem2";
import { Title } from "@/app/components/Title/Title";
import { dbFirebase } from "@/app/firebaseConfig";
import { get, ref } from "firebase/database";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chi tiết bài hát",
  description: "Trang chi tiết bài hát của Music Web, nơi bạn có thể khám phá và tìm kiếm các bài hát theo thể loại, nghệ sĩ, hoặc album yêu thích của mình.",
};

export default async function MusicDetailPage(props: any) {
  const { id } = await props.params;
  
  let dataFinal: any = {};
  const songDetailSnapshot = await get(ref(dbFirebase, '/songs/' + id));
  if (songDetailSnapshot.exists()) {
    dataFinal = songDetailSnapshot.val();
    
    let singer = "";
    if (dataFinal.singerId && Array.isArray(dataFinal.singerId)) {
      for (const singerId of dataFinal.singerId) {
        const singerSnapshot = await get(ref(dbFirebase, '/singers/' + singerId));
        if (singerSnapshot.exists()) {
          const dataSinger = singerSnapshot.val();
          singer += dataSinger.title + ", ";
        }
      }
    }
    singer = singer.slice(0, -2);
    dataFinal.singer = singer;
  }

  const dataSection3: any[] = [];
  const songSnapshot = await get(ref(dbFirebase, '/songs/'));
  if (songSnapshot.exists()) {
    const songs: any[] = [];
    songSnapshot.forEach(item => {
      songs.push({ key: item.key, data: item.val() });
    });

    for (const item of songs) {
      const key = item.key;
      const data = item.data;
      if (data.categoryId === dataFinal.categoryId && key !== id) {
        let singer = "";
        if (data.singerId && Array.isArray(data.singerId)) {
          for (const singerId of data.singerId) {
            const singerSnapshot = await get(ref(dbFirebase, '/singers/' + singerId));
            if (singerSnapshot.exists()) {
              const dataSinger = singerSnapshot.val();
              singer += dataSinger.title + ", ";
            }
          }
        }
        singer = singer.slice(0, -2);

        dataSection3.push({
          id: key,
          image: data.image,
          title: data.title,
          singer: singer,
          time: "3:36",
          link: `/song/${key}`,
          linkSinger: `/singers/${data.singerId ? data.singerId[0] : ""}`,
          audio: data.audio
        });
      }
    }
  }

  return (
    <>
      <CardInfo
        image={dataFinal.image}
        title={dataFinal.title}
        description={dataFinal.singer}
      />
      <Title title="Lời bài hát" />
      <div className="p-[20px] bg-[#212121] text-[#FFFFFF] text-[14px] font-[500] rounded-[15px] mb-[30px] whitespace-pre-line">
        {dataFinal.lyric}
      </div>
      <Title title="Bài Hát Cùng Danh Mục" />
      <div className="grid grid-cols-1 gap-[10px]">
        {/* Item */}
        {dataSection3.map((item, index) => (
          <SongItem2
            key={index}
            item={item}
          />
        ))}
      </div>
    </>
  );
}
