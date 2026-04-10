type Props = {
  title: string;
  subtitle: string;
  description: string;
  bgColor: string;
  image?:string;
  align?: "left" | "right" | "center";
  largeImage?:boolean;

};

export default function Card({ title, subtitle, description, bgColor, image, align="left", largeImage=false}: Props) {
  return (
    <div className={`relative w-[500px] h-[300px] p-6 rounded-3xl text-white flex ${bgColor}`}>

      <div className={`${align === "left" ? "ml-[180px]":"mr-[180px]"}`}>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mt-3 text-xl font-semibold">{subtitle}</p>
      
        <p className="mt-3 text-m">{description}</p>
      </div>


      {image && (
        <img
          src={image}
          className={`absolute float-img ${
            largeImage
              ? align === "left"
                ? "left-[-100px] bottom-[-20px] w-[320px]"
                : align === "right"
                  ? "right-[-80px] bottom-[-40px] w-[200px]"
                  : "center bottom-[-20px] w-[500px]"

              : align === "left"
              ? "left-[-80px] bottom-[-50px] w-[300px]"
              : "right-[-30px] bottom-[-40px] w-[200px]"

          }`}
        />
      )}
    </div>
  );
}