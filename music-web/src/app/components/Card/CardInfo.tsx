export const CardInfo = (
  props: {
    image: string;
    title: string;
    description: string;
  }
) => {
  const { image, title, description } = props;

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left mb-[30px] gap-[20px]">
        <div className="w-[120px] sm:w-[180px] h-auto aspect-square overflow-hidden rounded-[15px] shrink-0">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="flex-1">
          <div className="font-[700] text-[24px] sm:text-[35px] text-[#00ADEF] mb-[5px] sm:mb-[10px]">
            {title}
          </div>
          <div className="font-[400] text-[13px] sm:text-[14px] text-[#EFEEE0]">
            {description}
          </div>
        </div>
      </div>
    </>
  )
}