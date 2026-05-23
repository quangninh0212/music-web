import { CardItem } from "@/app/components/Card/CardItem";
import { Title } from "@/app/components/Title/Title";
import { dbFirebase } from "@/app/firebaseConfig";
import { onValue, ref } from "@firebase/database";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Danh mục bài hát",
  description: "Trang danh mục bài hát của Music Web, nơi bạn có thể khám phá và tìm kiếm các bài hát theo thể loại, nghệ sĩ, hoặc album yêu thích của mình.",
};

export default function CategoryPage() {
  const dataFinal: any[] = [];
  const categoryRef = ref(dbFirebase, '/categories/');
  onValue(categoryRef, (items) => {
    items.forEach(item => {
      const key = item.key;
      const data = item.val();
      dataFinal.push({
        id: key,
        image: data.image,
        title: data.title,
        description: data.description,
        link: `/categories/${key}`
      });
    });
  });

  return (
    <>
      <div className="mb-[30px]">
        <Title title="Danh Mục Bài Hát" />
        <div className="grid grid-cols-5 gap-[20px]">
          {dataFinal.map((item, index) => (
            <CardItem key={index} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}
