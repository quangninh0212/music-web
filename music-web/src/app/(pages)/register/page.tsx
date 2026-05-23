import { Title } from "@/app/components/Title/Title";
import { Metadata } from "next";
import { Form } from "@/app/(pages)/register/Form";

export const metadata: Metadata = {
  title: "Đăng ký",
  description: "Trang đăng ký của Music Web, nơi bạn có thể tạo tài khoản mới để truy cập vào dịch vụ của chúng tôi.",
};

export default function RegisterPage() {

  return (
    <>
      <div className="w-full max-w-[500px] mx-auto mt-[40px] md:mt-[60px] px-[15px] sm:px-0">
        <Title
          title="Đăng Ký Tài Khoản"
          className="text-center"
        />
        <Form />
      </div>
    </>
  );
}
