"use client"

import Link from "next/link"
import { TiHome } from "react-icons/ti";
import { FaMusic, FaPodcast, FaHeart, FaSignOutAlt, FaUserPlus, FaUser } from "react-icons/fa";
import { useEffect, useState } from "react";
import { authFirebase } from "@/app/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { MenuItem } from "@/app/components/Sider/MenuItem";


export const Sider = () => {
  const [isLogin, setIsLogin] = useState<boolean>();

  useEffect(() => {
    onAuthStateChanged(authFirebase, (user) => {
      if (user) {
        setIsLogin(true);
      } else {
        setIsLogin(false);
      }
    });
  }, []);

  const menu = [
    {
      icon: <TiHome />,
      title: "Trang chủ",
      link: "/"
    },
    {
      icon: <FaMusic />,
      title: "Danh mục bài hát",
      link: "/categories"
    },
    {
      icon: <FaPodcast />,
      title: "Ca sĩ",
      link: "/singers"
    },
    {
      icon: <FaHeart />,
      title: "Bài hát yêu thích",
      link: "/wishlist",
      isLogin: true
    },
    {
      icon: <FaSignOutAlt />,
      title: "Đăng xuất",
      link: "/logout",
      isLogin: true
    },
    {
      icon: <FaUser />,
      title: "Đăng nhập",
      link: "/login",
      isLogin: false
    },
    {
      icon: <FaUserPlus />,
      title: "Đăng ký",
      link: "/register",
      isLogin: false
    }
  ];

  return (
    <>
      <div className="bg-[#212121] h-[100vh] fixed w-[280px]">
        <div className="bg-[#1C1C1C] py-[25px] px-[20px]">
          <Link href="/">
            <img
              src="/logo.svg"
              alt="Logo"
              className="h-[42px] w-auto "
            />
          </Link>
        </div>
        <nav className="py-[30px] px-[20px]">
          <ul className="">
            {menu.map((item, index) => (
              <MenuItem key={index} item={item} isLogin={isLogin} />
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}