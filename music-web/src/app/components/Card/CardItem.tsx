import Link from "next/link"

export const CardItem = (props: { item: any }) => {
  const { item } = props;
  const { image, title, description, link } = item;
  return (
    <>
      <div className="w-full">
        <Link
          href={link}
          className="block w-full"
        >
          <div className="mb-[10px] w-full h-auto rounded-[15px] aspect-square overflow-hidden">
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div
            title={title}
            className="font-[700] text-[14px] text-[#FFFFFF] mb-[5px] line-clamp-1 hover:text-[#00ADEF] transition-colors"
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