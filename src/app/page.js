import Image from "next/image";
// import logo from "/images/riobin logo.png";
// import '' from 'images'
// import { response } from "constants/constant";
export default function Home() {
  return (
    <div className="flex h-screen">
      <div className="m-auto">
        {/* <h3 className="center">Let's just say this page exists</h3> */}
        <Image
          src="/images/riobin logo.png"
          width={400}
          height={300}
          alt="logo"
        />
      </div>
    </div>
  );
}
