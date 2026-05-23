export const PlayInfo = () => {
  return (
    <>
      <div className="flex items-center w-[130px] sm:w-[180px] md:w-[219px] shrink-0 min-w-0">
        <div className="w-[49px] h-[49px] rounded-[14px] overflow-hidden shrink-0">
          <img
            src="/"
            alt=""
            className="w-full h-full object-cover inner-image"
          />
        </div>
        <div className="ml-[12px] flex-1 min-w-0">
          <div
            title=""
            className="font-[700] text-[14px] sm:text-[15px] text-[#FFFFFF] mb-[2px] inner-title line-clamp-1 truncate"
          >

          </div>
          <div
            title=""
            className="font-[700] text-[11px] sm:text-[12px] text-[#FFFFFF70] inner-singer line-clamp-1 truncate"
          >

          </div>
        </div>
      </div>
    </>
  )
}