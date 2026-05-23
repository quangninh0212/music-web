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
      <div className="flex items-center mb-[30px]">
        <div className="w-[180px] h-auto aspect-square overflow-hidden rounded-[15px]">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="flex-1 ml-[20px]">
          <div className="font-[700] text-[35px] text-[#00ADEF] mb-[10px]">
            {title}
          </div>
          <div className="font-[400] text-[14px] text-[#EFEEE0]">
            {description}
          </div>
        </div>
      </div>
    </>
  )
}