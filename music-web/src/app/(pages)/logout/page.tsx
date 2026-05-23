"use client"

import { authFirebase } from "@/app/firebaseConfig";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Swal from "sweetalert2";

export default function LogoutPage() {
  const router = useRouter();
  useEffect(() => {
    signOut(authFirebase).then(() => {
      Swal.fire({
        title: "Đăng xuất thành công!",
        icon: "success",
        draggable: true
      }).then(() => {
        router.push("/login");
      })
    }).catch((error) => {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Lỗi !",
        text: "Đã có lỗi xảy ra!",
      });
    });
  }, []);
  return (
    <>
    </>
  );
}
