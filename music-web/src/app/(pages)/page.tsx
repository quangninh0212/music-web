import { CardItem } from "@/app/components/Card/CardItem";
import { SongItem } from "@/app/components/Song/SongItem";
import { Title } from "@/app/components/Title/Title";
import { dbFirebase } from "@/app/firebaseConfig";
import { get, ref } from "firebase/database";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Trang chủ",
  description: "Trang chủ của ứng dụng âm nhạc",
};

export default async function HomePage() {

  // Section 1: Nghe nhiều
  const dataSection1: any[] = [];
  const songSnapshot = await get(ref(dbFirebase, '/songs/'));
  if (songSnapshot.exists()) {
    const songs: any[] = [];
    songSnapshot.forEach(item => {
      songs.push({ key: item.key, data: item.val() });
    });

    for (const item of songs) {
      if (dataSection1.length >= 3) break;
      const key = item.key;
      const data = item.data;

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

      dataSection1.push({
        id: key,
        image: data.image,
        title: data.title,
        singer: singer,
        listen: data.listen,
        link: `/song/${key}`,
        linkSinger: `/singers/${data.singerId ? data.singerId[0] : ""}`,
        audio: data.audio,
        wishlist: data.wishlist
      });
    }
  }
  // End Section 1
  
  // Section 2: Danh mục nổi bật
  const dataSection2: any[] = [];
  const categorySnapshot = await get(ref(dbFirebase, '/categories/'));
  if (categorySnapshot.exists()) {
    categorySnapshot.forEach(item => {
      const key = item.key;
      const data = item.val();
      if (dataSection2.length < 5) {
        dataSection2.push({
          id: key,
          image: data.image,
          title: data.title,
          description: data.description,
          link: `/categories/${key}`
        });
      }
    });
  }
  // End Section 2

  // Section 3: Ca sĩ nổi bật
  const dataSection3: any[] = [];
  const singerSnapshotRef = await get(ref(dbFirebase, '/singers/'));
  if (singerSnapshotRef.exists()) {
    singerSnapshotRef.forEach(item => {
      const key = item.key;
      const data = item.val();
      if (dataSection3.length < 5) {
        dataSection3.push({
          id: key,
          image: data.image,
          title: data.title,
          description: data.description,
          link: `/singers/${key}`
        });
      }
    });
  }
  // End Section 3

  return (
    <>
      {/* Section 1 */}
      <div className="flex flex-col lg:flex-row items-start mb-[30px] gap-[20px]">
        <div
          className="bg-no-repeat bg-cover w-full lg:w-[50%] xl:w-[534px] flex items-center rounded-[15px] shrink-0"
          style={{ backgroundImage: "url('/demo/bg-1.png')" }}
        >
          <div className="ml-[20px] sm:ml-[30px] mr-[15px] sm:mr-[34px] flex-1 py-[25px]">
            <div className="font-[700] text-[26px] sm:text-[32px] text-[#FFFFFF] leading-tight">
              Nhạc EDM
            </div>
            <div className="font-[500] text-[12px] sm:text-[14px] text-[#FFFFFF] mt-[8px]">
              Top 100 Nhạc Electronic/Dance Âu Mỹ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Top 100 Nhạc Electronic/Dance Âu Mỹ
            </div>
          </div>
          <div className="w-[120px] sm:w-[180px] md:w-[215px] aspect-[215.52/321] mr-[15px] sm:mr-[24px] mt-[30px] sm:mt-[40px] shrink-0">
            <img
              src="/demo/image-2.png"
              alt="Pexels Photo by Eric Esma"
              className="h-auto w-full block object-contain"
            />
          </div>
        </div>
        <div className="flex-1 min-w-0 w-full">
          <Title title="Nghe Nhiều" />
          <div className="grid grid-cols-1 gap-[9px]">
            {dataSection1.map((item, index) => (
              <SongItem key={index} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Section 2: Danh mục nổi bật */}
      <div className="mb-[30px]">
        <Title title="Danh Mục Nổi Bật" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-[15px] md:gap-[20px]">
          {dataSection2.map((item, index) => (
            <CardItem key={index} item={item} />
          ))}
        </div>
      </div>

      {/* Section 3: Ca sĩ nổi bật */}
      <div className="mb-[30px]">
        <Title title="Ca Sĩ Nổi Bật" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-[15px] md:gap-[20px]">
          {dataSection3.map((item, index) => (
            <CardItem key={index} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}
