import Image from "next/image";
// import { response } from "constants/constant";
export default function Riverio1() {
  const itemInfo = [
    {
      label: "Cert Number",
      image: false,
      value: "261998151",
    },
    {
      label: "Item Grade",
      image: false,
      value: "GEM MT 10",
    },
    {
      label: "Label Type",
      image: true,
      value: "w/ Fugitive Ink Technology",
    },
    {
      label: "Reverse Cert/Barcode",
      image: false,
      value: "YES",
    },
    {
      label: "Year",
      image: false,
      value: "2026",
    },
    {
      label: "Brand/Title",
      image: false,
      value: "RIOBIN SERIES VOL. 1",
    },
    {
      label: "Subject",
      image: false,
      value: "RIVERIO",
    },
    {
      label: "Card Number",
      image: false,
      value: "203",
    },
    {
      label: "Category",
      image: false,
      value: "TCG CARDS",
    },
    {
      label: "Variety/Pedigree",
      image: false,
      value: "SPECIAL ART RARE",
    },
  ];

  const response = {
    itemInfo: itemInfo,
    certNo: "#261998151",
    nameDisplay: "2026 RIOBIN SERIES VOL. 1 #203 RIVERIO SPECIAL ART RARE",
    imageSource: {
      front:
        "https://d1htnxwo4o0jhw.cloudfront.net/cert/130555299/small/xjwxnh8H20SfrbavaWClCg_c89c8.jpg",
      back: "https://d1htnxwo4o0jhw.cloudfront.net/cert/130555299/small/S0zAOS2W_kOcLmozQqm2DA_bac05.jpg",
    },
    itemGrade: "GEM MT 10",
    psaEstimate: "$1000",
    psaPopulation: 1,
    psaPopHigher: 0,
  };

  return (
    <div className="min-w-wrapper max-w-wrapper mx-auto mb-12 flex w-full flex-col gap-y-10 p-8 md:w-[720px] md:max-w-none md:min-w-0 md:p-8">
      <p className="text-caption2 text-tertiary text-center text-pretty">
        According to the ILY database, the requested certification number is
        defined as the following:
      </p>
      <div className="flex w-full justify-center">
        <div className="flex h-15 w-[343px] items-center justify-center border-8 border-brand-flip-red">
          <p className="text-subtitle1">{response.certNo}</p>
        </div>
      </div>
      <h1 className="text-display6 w-full text-center uppercase">
        {response.nameDisplay}
      </h1>

      <div className="flex w-full justify-center gap-6 align-middle">
        {/* <button class="relative w-1/2" tabindex="0"> */}
        <div className="relative w-1/2">
          <img
            itemProp="contentUrl"
            alt="Cert image 1"
            width="380"
            height="650"
            decoding="async"
            data-nimg="1"
            className="animate-fadeIn w-full"
            src={response.imageSource.front}
            style={{ color: `transparent` }}
          />
        </div>

        {/* <meta itemprop="width" content="380"><meta itemprop="height" content="650"></button> */}
        {/* <button class="relative w-1/2" tabindex="0"> */}
        <div className="relative w-1/2">
          <img
            itemProp="contentUrl"
            alt="Cert image 2"
            width="380"
            height="651"
            decoding="async"
            data-nimg="1"
            className="animate-fadeIn w-full"
            src={response.imageSource.back}
            style={{ color: `transparent` }}
          />
        </div>

        {/* <meta itemprop="width" content="380"><meta itemprop="height" content="651"></button> */}
      </div>

      <div className="flex flex-col md:flex-row md:space-x-3 w-full justify-center">
        <div className="mb-12 flex flex-col my-3 w-full">
          <div className="grid grid-cols-2 gap-2">
            <div
              role="group"
              aria-labelledby="_S_1_"
              className="bg-secondary flex flex-col items-center justify-center rounded-xl p-4"
            >
              <p
                id="_S_1_"
                className="text-caption2 text-tertiary whitespace-nowrap uppercase"
              >
                Item Grade
              </p>
              <p className="text-body1 text-primary mt-1 text-center font-semibold uppercase">
                {response.itemGrade}
              </p>
            </div>

            <div
              role="group"
              aria-labelledby="_S_1_"
              className="bg-secondary flex flex-col items-center justify-center rounded-xl p-4"
            >
              <p
                id="_S_1_"
                className="text-caption2 text-tertiary whitespace-nowrap uppercase"
              >
                PSA Estimate
              </p>
              <p className="text-body1 text-primary mt-1 text-center font-semibold uppercase">
                {response.psaEstimate}
              </p>
            </div>

            <div
              role="group"
              aria-labelledby="_S_1_"
              className="bg-secondary flex flex-col items-center justify-center rounded-xl p-4"
            >
              <p
                id="_S_1_"
                className="text-caption2 text-tertiary whitespace-nowrap uppercase"
              >
                PSA Population
              </p>
              <p className="text-body1 text-primary mt-1 text-center font-semibold uppercase">
                {response.psaPopulation}
              </p>
            </div>

            <div
              role="group"
              aria-labelledby="_S_1_"
              className="bg-secondary flex flex-col items-center justify-center rounded-xl p-4"
            >
              <p
                id="_S_1_"
                className="text-caption2 text-tertiary whitespace-nowrap uppercase"
              >
                PSA POP HIGHER
              </p>
              <p className="text-body1 text-primary mt-1 text-center font-semibold uppercase">
                {response.psaPopHigher}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-subtitle2 mb-3">Item Information</h2>
        <dl className="text-body1">
          {response.itemInfo.map((item, i) => (
            <div className="flex w-full py-3" key={item.label}>
              <dt className="text-body1 text-tertiary w-1/2">{item.label}</dt>
              <dd className="text-body1 w-1/2 flex-row font-semibold text-balance uppercase">
                {item.image && (
                  <div className="relative mr-2">
                    <img
                      itemProp="contentUrl"
                      alt=""
                      loading="lazy"
                      width="36"
                      height="20"
                      decoding="async"
                      data-nimg="1"
                      className="animate-fadeIn"
                      src="https://i.psacard.com/psacard/images/cert/table-image-ink.png?fm=webp&amp;q=80"
                      // style="color: transparent;"
                    />
                  </div>
                )}
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
