import { CardItem } from "@/app/components/Card/CardItem";
import { Title } from "@/app/components/Title/Title";
import { dbFirebase } from "@/app/firebaseConfig";
import { onValue, ref } from "@firebase/database";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Danh sách ca sĩ",
  description: "Trang danh sách ca sĩ của Music Web, nơi bạn có thể khám phá và tìm kiếm các ca sĩ yêu thích của mình.",
};

export default function SingersPage() {
  const dataSection1: any[] = [];
  const singerRef = ref(dbFirebase, '/singers/');
  onValue(singerRef, (items) => {
    items.forEach(item => {
      const key = item.key;
      const data = item.val();
      dataSection1.push({
        id: key,
        image: data.image,
        title: data.title,
        description: data.description,
        link: `/singers/${key}`
      })
    });
  });

  return (
    <>
      <div className="mb-[30px]">
        <Title title="Danh Sách Ca Sĩ" />
        <div className="grid grid-cols-5 gap-[20px]">
          {dataSection1.map((item, index) => (
            <CardItem key={index} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}
