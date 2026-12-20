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
      <p className=" text-tertiary text-center text-pretty">
        Select certification number
      </p>

      <div className="text-center">
        <select
          defaultValue="Select certification number"
          className="select"
          onChange={(e) => {
            setCert(e.target.value);
          }}
          style={{ background: "white", border: "grey 1px solid" }}
        >
          <option disabled={true}>Select certification number</option>
          <option value="261998150">261998150</option>
          <option value="261998151">261998151</option>
        </select>

        <button className="ml-3 btn " onClick={goToCert}>
          Go!
        </button>
      </div>
    </div>
  );
}
