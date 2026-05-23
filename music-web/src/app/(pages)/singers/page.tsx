import { CardItem } from "@/app/components/Card/CardItem";
import { Title } from "@/app/components/Title/Title";
import { dbFirebase } from "@/app/firebaseConfig";
import { get, ref } from "firebase/database";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Danh sách ca sĩ",
  description: "Trang danh sách ca sĩ của Music Web, nơi bạn có thể khám phá và tìm kiếm các ca sĩ yêu thích của mình.",
};

export default async function SingersPage() {
  const dataSection1: any[] = [];
  const singerSnapshot = await get(ref(dbFirebase, '/singers/'));
  if (singerSnapshot.exists()) {
    singerSnapshot.forEach(item => {
      const key = item.key;
      const data = item.val();
      dataSection1.push({
        id: key,
        image: data.image,
        title: data.title,
        description: data.description,
        link: `/singers/${key}`
      });
    });
  }

  return (
    <>
      <div className="mb-[30px]">
        <Title title="Danh Sách Ca Sĩ" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-[15px] md:gap-[20px]">
          {dataSection1.map((item, index) => (
            <CardItem key={index} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}
