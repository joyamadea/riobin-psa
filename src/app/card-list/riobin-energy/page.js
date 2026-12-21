import Image from "next/image";
// import { response } from "constants/constant";
export default function Energy() {
  const cards = [
    {
      url: "/images/card/energy/01 glossy.png",
      id: 1,
    },
    {
      url: "/images/card/energy/02 glossy.png",
      id: 2,
    },
  ];
  return (
    <div className="min-w-wrapper max-w-wrapper mx-auto mb-12 flex w-full flex-col gap-y-10 p-8 md:w-[720px] md:max-w-none md:min-w-0 md:p-8">
      <h1 className="text-display6 w-full text-center uppercase">
        RIOBIN ENERGY CARD LIST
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
