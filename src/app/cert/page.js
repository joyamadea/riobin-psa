"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CertMain() {
  const router = useRouter();

  const [cert, setCert] = useState("");

  function goToCert() {
    if (cert == "" ? console.log("oop") : router.push("/cert/" + cert));
  }

  return (
    <div className="min-w-wrapper max-w-wrapper mx-auto mb-12 flex w-full flex-col gap-y-10 p-8 md:w-[720px] md:max-w-none md:min-w-0 md:p-8">
      <p className=" text-title text-center text-pretty">Certification</p>

      <div className="text-center grid grid-cols-3 gap-4">
        <select
          defaultValue="Select certification number"
          className="select col-span-3 md:col-span-2 w-full"
          onChange={(e) => {
            setCert(e.target.value);
          }}
          style={{ background: "white", border: "grey 1px solid" }}
        >
          <option disabled={true}>Select certification number</option>
          <option value="261998150">261998150</option>
          <option value="261998151">261998151</option>
        </select>

        <button className="btn col-span-3 md:col-span-1" onClick={goToCert}>
          Go!
        </button>
      </div>
    </div>
  );
}
