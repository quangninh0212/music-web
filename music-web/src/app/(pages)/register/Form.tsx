"use client"

import { createUserWithEmailAndPassword } from "firebase/auth";
import { authFirebase, dbFirebase } from "@/app/firebaseConfig";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { ref, set } from "firebase/database";

export const Form = () => {
  const router = useRouter();

  const handleSubmit = (event: any) => {
    event.preventDefault();

    const form = event.target;
    const fullName = form.fullName.value;
    const email = form.email.value;
    const password = form.password.value;

    if (!fullName || !email || !password) {
      Swal.fire({
        icon: "error",
        title: "Lỗi !",
        text: "Vui lòng điền đầy đủ thông tin!"
      });
      return;
    }

    createUserWithEmailAndPassword(authFirebase, email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        if (user) {
          set(ref(dbFirebase, 'users/' + user.uid), {
            fullName: fullName
          }).then(() => {
            Swal.fire({
              title: "Đăng ký thành công!",
              icon: "success",
              draggable: true
            }).then(() => {
              router.push("/");
            })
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
        onSubmit={handleSubmit}
      >
        <label
          htmlFor="fullName"
          className="mb-[5px]"
        >
          <span className="text-[14px] font-[600] text-[#FFFFFF] mr-[5px]">
            Họ Tên
          </span>
          <span className="text-[14px] font-[600] text-[#F21D2F]">
            *
          </span>
        </label>
        <input
          type="text"
          name="fullName"
          id="fullName"
          placeholder="Ví dụ: Le Van A"
          required={true}
          className="w-full h-[50px] py-[16px] pl-[16px] pr-[32px] rounded-[6px] bg-[#FFFFFF] text-[14px] font-[600] text-[#000000] text:placeholder-[#8D9396] mb-[15px] outline-none"
        />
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
          Đăng Ký
        </button>
      </form>
    </>
  )
}