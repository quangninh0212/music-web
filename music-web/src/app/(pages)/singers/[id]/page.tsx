import { CardInfo } from "@/app/components/Card/CardInfo";
import { SongItem2 } from "@/app/components/Song/SongItem2";
import { Title } from "@/app/components/Title/Title";
import { dbFirebase } from "@/app/firebaseConfig";
import { onValue, ref } from "@firebase/database";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chi tiết ca sĩ",
  description: "Trang chi tiết ca sĩ của Music Web, nơi bạn có thể khám phá và tìm kiếm các ca sĩ yêu thích của mình.",
};

export default async function SingerDetailPage(props: any) {
  const { id } = await props.params;
  let dataFinal: any = {};

  onValue(ref(dbFirebase, '/singers/' + id), (item) => {
    const data = item.val();
    dataFinal = data;
  });

  const dataSection2: any[] = [];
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
      if (data.singerId.includes(id)) {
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
        })
      }
    });
  });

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
