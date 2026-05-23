import { CardInfo } from "@/app/components/Card/CardInfo";
import { SongItem2 } from "@/app/components/Song/SongItem2";
import { Title } from "@/app/components/Title/Title";
import { dbFirebase } from "@/app/firebaseConfig";
import { onValue, ref } from "@firebase/database";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chi tiết bài hát",
  description: "Trang chi tiết bài hát của Music Web, nơi bạn có thể khám phá và tìm kiếm các bài hát theo thể loại, nghệ sĩ, hoặc album yêu thích của mình.",
};

export default async function MusicDetailPage(props: any) {
  const { id } = await props.params;
  let dataFinal: any = {};

  onValue(ref(dbFirebase, '/songs/' + id), (item) => {
    dataFinal = item.val();

    let singer = "";
    for (const singerId of dataFinal.singerId) {
      onValue(ref(dbFirebase, '/singers/' + singerId), (itemSinger) => {
        const dataSinger = itemSinger.val();
        singer += dataSinger.title + ", ";
      })
    }
    singer = singer.slice(0, -2);
    dataFinal.singer = singer;
  });

  const dataSection3: any[] = [];
  const songRef = ref(dbFirebase, '/songs/');
  onValue(songRef, (items) => {
    items.forEach(item => {
      const key = item.key;
      const data = item.val();
      let singer = "";
      for (const singerId of data.singerId) {
        onValue(ref(dbFirebase, '/singers/' + singerId), (itemSinger) => {
          const dataSinger = itemSinger.val();
          singer += dataSinger.title + ", ";
        })
      }
      singer = singer.slice(0, -2);
      if (data.categoryId === dataFinal.categoryId && key !== id) {
        dataSection3.push({
          id: key,
          image: data.image,
          title: data.title,
          singer: singer,
          time: "3:36",
          link: `/song/${key}`,
          linkSinger: `/singers/${data.singerId[0]}`,
          audio: data.audio
        })
      }
    });
  });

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
