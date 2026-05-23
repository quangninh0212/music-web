import Link from "next/link"

export const CardItem = (props: { item: any }) => {
  const { item } = props;
  const { image, title, description, link } = item;
  return (
    <>
      <div className="">
        <Link
          href={link}
          className=""
        >
          <div className="mb-[10px] w-[180px] h-auto rounded-[15px] aspect-square overflow-hidden">
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
          <div
            title={title}
            className="font-[700] text-[14px] text-[#FFFFFF] mb-[10px] line-clamp-1"
          >
            {title}
          </div>
          <div
            title={description}
            className="font-[400] text-[12px] text-[#FFFFFF80] line-clamp-1"
          >
            {description}
          </div>
        </Link>
      </div>
    </>
  )
}