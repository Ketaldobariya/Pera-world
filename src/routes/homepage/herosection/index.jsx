import React from "react";
import HeroImg from "../../../assets/images/Hero image.png";
export default function HeroSection() {
  return (
    <section className="bg-[#F7F5FD] max-w-[1280px] mx-auto py-[70px] px-[100px] max-mobile-sm:px-6.25 max-mobile-sm:py-20">
      <div className="flex items-center justify-between max-mobile-sm:flex-col max-mobile-sm:gap-15">
        <div className="">
          <h1 className="max-w-[423.79px] font-Regular font-semibold max-mobile-sm:text-[50px] leading-[60px] text-[80px] max-mobile-sm:text-center leading-[90px] text-[#2D2D2D] mb-7.5">
            Pet Store & Beyond
          </h1>
          <p className="opacity-[50%] max-w-[466px] mb-[41px] font-normal font-Regular text-[18px] leading-[32px] text-[#2D2D2D]">
            This is a sample landing page, created with Figma and Anima. No
            coding involved.
          </p>
          <a href="https://animaapp.com/?utm_source=figma-samples&utm_campaign=figma-lp-pets&utm_medium=figma-samples" target="_blank">
            <button className="bg-[#F8D57E] px-[50px] py-[16px] rounded-[10px] font-Regular font-normal text-[18px] leading-[32px] text-center flex items-center text-[#2D2D2D]">
              Get Started
            </button>
          </a>
        </div>
        <div className="">
          <img src={HeroImg} alt="HeroImg"/>
        </div>
      </div>
    </section>
  );
}
