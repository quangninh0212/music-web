"use client"

import { authFirebase } from "@/app/firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export const Form = () => {
  const router = useRouter();
  const handleLogin = (event: any) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;

    if (!email || !password) {
      Swal.fire({
        icon: "error",
        title: "Lỗi !",
        text: "Vui lòng điền đầy đủ thông tin!"
      });
      return;
    }

    signInWithEmailAndPassword(authFirebase, email, password)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        if (user) {
          Swal.fire({
            title: "Đăng nhập thành công!",
            icon: "success",
            draggable: true
          }).then(() => {
            router.push("/");
          })
        }
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          icon: "error",
          title: "Lỗi !",
          text: "Đã có lỗi xảy ra!",
        });
      });
  }

  return (
    <>
      <form
        action=""
        className="flex flex-col items-start justify-start w-full"
        onSubmit={handleLogin}
      >
        <label
          htmlFor="email"
          className="mb-[5px]"
        >
          <span className="text-[14px] font-[600] text-[#FFFFFF] mr-[5px]">
            Email
          </span>
          <span className="text-[14px] font-[600] text-[#F21D2F]">
            *
          </span>
        </label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Ví dụ: levana@gmail.com"
          required={true}
          className="w-full h-[50px] py-[16px] pl-[16px] pr-[32px] rounded-[6px] bg-[#FFFFFF] text-[14px] font-[600] text-[#000000] text:placeholder-[#8D9396] mb-[15px] outline-none"
        />
        <label
          htmlFor="password"
          className="mb-[5px]"
        >
          <span className="text-[14px] font-[600] text-[#FFFFFF] mr-[5px]">
            Mật khẩu
          </span>
          <span className="text-[14px] font-[600] text-[#F21D2F]">
            *
          </span>
        </label>
        <input
          type="password"
          name="password"
          id="password"
          required={true}
          className="w-full h-[50px] py-[16px] pl-[16px] pr-[32px] rounded-[6px] bg-[#FFFFFF] text-[14px] font-[600] text-[#000000] text:placeholder-[#8D9396] mb-[15px] outline-none"
        />
        <button
          type="submit"
          className="w-full h-[50px] rounded-[6px] bg-[#00ADEF] py-[14px] px-[44px] text-[16px] font-[700] text-[#FFFFFF]"
        >
          Đăng Nhập
        </button>
      </form>
    </>
  )
}