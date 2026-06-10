import React from "react";
import Image from "../../../assets/images/Mask group.png";
import Black from "../../../assets/images/Rectangle.png";
import Play from "../../../assets/images/Polygon.svg";
export default function ImageSection() {
  return (
    <section className="mx-auto max-w-[1280px] bg-[#F2FAF8]">
      <div className="relative py-[70px] mx-[257px]">
        <img className=" w-[765px] h-[460px]" src={Image} alt="Image" />
        <img
          className="absolute top-[70px] left-[0] w-[765px] h-[460px]"
          src={Black}
          alt="Black"
        />
        <img className="absolute top-[50%] left-[50%]" src={Play} alt="Play"/>
      </div>
    </section>
  );
}
