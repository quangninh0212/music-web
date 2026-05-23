export const PlayInfo = () => {
  return (
    <>
      <div className="flex items-center w-[219px]">
        <div className="w-[49px] rounded-[14px] aspect-[1/1] overflow-hidden">
          <img
            src="/"
            alt=""
            className="w-full h-full object-cover inner-image"
          />
        </div>
        <div className="ml-[12px] flex-1">
          <div
            title=""
            className="font-[700] text-[15px] text-[#FFFFFF] mb-[2px] inner-title line-clamp-1"
          >

          </div>
          <div
            title=""
            className="font-[700] text-[12px] text-[#FFFFFF70] inner-singer line-clamp-1"
          >

          </div>
        </div>
      </div>
    </>
  )
}