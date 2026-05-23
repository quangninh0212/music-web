"use client"

import { authFirebase, dbFirebase } from "@/app/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth/web-extension";
import { ref, runTransaction } from "firebase/database";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa6";
import Swal from "sweetalert2";

export const ButtonHeart = (props: any) => {
  const router = useRouter();
  const { item, className } = props;
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    onAuthStateChanged(authFirebase, (user) => {
      if (user) {
        const userId = user.uid;
        if (item.wishlist && item.wishlist[userId]) {
          setIsActive(true);
        }
      }
    })
  }, []);

  const handleAddWishList = () => {
    const userId = authFirebase?.currentUser?.uid;
    if (userId) {
      const songRef = ref(dbFirebase, '/songs/' + item.id);
      runTransaction(songRef, (song) => {
        if (song) {
          if (song.wishlist && song.wishlist[userId]) {
            song.wishlist[userId] = null;
            setIsActive(false);
          } else {
            if (!song.wishlist) {
              song.wishlist = {};
            }
            song.wishlist[userId] = true;
            setIsActive(true);
          }
        }
        return song;
      });
    }
    else {
      Swal.fire({
        title: "Bạn cần đăng nhập để thêm vào yêu thích",
        icon: "warning",
        showCancelButton: true,
        cancelButtonText: "Hủy",
        confirmButtonText: "Đăng nhập",
      }).then((result) => {
        if (result.isConfirmed) {
          router.push("/login");
        }
      });
    }
  }

  return (
    <>
      <button
        className={className + (isActive ? "border-[#00ADEF] bg-[#00ADEF]" : "border-[#FFFFFF]")}
        onClick={handleAddWishList}
      >
        <FaHeart />
      </button>
    </>
  )
}