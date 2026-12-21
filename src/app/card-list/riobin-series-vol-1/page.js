import Image from "next/image";
// import { response } from "constants/constant";
export default function Vol1() {
  const cards = [
    {
      url: "/images/card/vol1/03 rainbow.png",
      id: 1,
    },
    {
      url: "/images/card/vol1/04 rainbow.png",
      id: 2,
    },
    {
      url: "/images/card/vol1/05 rainbow.png",
      id: 3,
    },
    {
      url: "/images/card/vol1/06 rainbow.png",
      id: 4,
    },
    {
      url: "/images/card/vol1/07 rainbow.png",
      id: 5,
    },
    {
      url: "/images/card/vol1/08 star.png",
      id: 6,
    },
    {
      url: "/images/card/vol1/09 star.png",
      id: 7,
    },
  ];
  return (
    <div className="min-w-wrapper max-w-wrapper mx-auto mb-12 flex w-full flex-col gap-y-10 p-8 md:w-[720px] md:max-w-none md:min-w-0 md:p-8">
      <h1 className="text-display6 w-full text-center uppercase">
        RIOBIN SERIES VOL. 1 CARD LIST
      </h1>

      <div className="grid grid-cols-none gap-4 md:grid-cols-3 justify-center">
        {cards.map((item) => (
          <div className="hover-3d">
            {/* content */}
            <figure className=" rounded-2xl">
              <img src={item.url} alt="Tailwind CSS 3D card" />
            </figure>
            {/* 8 empty divs needed for the 3D effect */}
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        ))}
      </div>
    </div>
  );
}
