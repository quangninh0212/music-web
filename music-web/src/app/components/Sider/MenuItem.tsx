import Link from "next/link";
import { usePathname } from "next/navigation";

export const MenuItem = (props: any) => {
  const { item, isLogin, onClick } = props;
  const pathname = usePathname();
  return (
    <>
      {(item.isLogin === undefined || item.isLogin === isLogin) && (
        <li className="mb-[30px]">
          <Link
            href={item.link}
            onClick={onClick}
            className={`flex items-center hover:text-[#00ADEF] ${pathname === item.link ? "text-[#00ADEF]" : "text-[#FFFFFF]"}`}
          >
            <span className="text-[22px] mr-[20px]">
              {item.icon}
            </span>
            <span className="font-[700] text-[16px] capitalize">
              {item.title}
            </span>
          </Link>
        </li>
      )}
    </>
  )
}