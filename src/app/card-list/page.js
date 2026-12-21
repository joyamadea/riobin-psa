import Image from "next/image";
// import { response } from "constants/constant";
export default function CardListMain() {
  const list = [
    {
      title: "RIOBIN SERIES VOL. 1",
      img: "/images/card/vol1.png",
      set: "riobin-series-vol-1",
    },
    {
      title: "RIOBIN ENERGY",
      img: "/images/card/energy.png",
      set: "riobin-energy",
    },
  ];

  return (
    <div className="min-w-wrapper max-w-wrapper mx-auto mb-12 flex w-full flex-col gap-y-10 p-8 md:w-[720px] md:max-w-none md:min-w-0 md:p-8">
      <h1 className="text-title w-full text-center uppercase">CARD LIST</h1>

      <div className="grid grid-cols-none gap-4 md:grid-cols-3 justify-center">
        {list.map((item) => (
          <a href={`/card-list/` + item.set}>
            <div className="card bg-base-100 shadow-sm hover:shadow-xl transition-shadow duration-300">
              <figure>
                <img src={item.img} alt="Shoes" />
              </figure>
              <div
                className="card-body md:min-h-25"
                style={{ background: "white" }}
              >
                <h2 className="card-title">{item.title}</h2>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
