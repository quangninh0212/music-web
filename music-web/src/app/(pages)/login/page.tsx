import { Form } from "@/app/(pages)/login/Form";
import { Title } from "@/app/components/Title/Title";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đăng nhập",
  description: "Trang đăng nhập của Music Web, nơi bạn có thể đăng nhập để truy cập vào tài khoản của mình.",
};

export default function LoginPage() {
  return (
    <>
      <div className="w-[500px] mx-auto mt-[60px]">
        <Title 
          title="Đăng Nhập Tài Khoản" 
          className="text-center"
        />
        <Form />
      </div>
    </> 
  );
}
