import { WishList } from "@/app/(pages)/wishlist/WishList";
import { Title } from "@/app/components/Title/Title";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Danh sách yêu thích",
  description: "Trang danh sách bài hát yêu thích của Music Web, nơi bạn có thể quản lý và xem danh sách bài hát yêu thích của mình.",
};

export default function WishlistPage() {

  return (
    <>
      <Title title="Bài Hát Yêu Thích" />
      <WishList />
    </>
  );
}
