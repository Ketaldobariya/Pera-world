import React from "react";
import Dog from "../../../assets/images/Dog.png";
export default function Woofsection() {
  return (
    <section className="max-w-[1280px] mx-auto py-[60px] px-[160px]  bg-[#FCFAF5]">
      <div className="flex items-center gap-25 ">
        <div className="">
          <div className="mb-10 max-w-[385px]">
            <h2 className=" font-Regular font-semibold text-[80px] leading-[90px] text-[#2D2D2D] mb-[30px]">
              Let’s talk, woof!{" "}
            </h2>
            <p className="font-Regular font-normal text-lg leading-8 text-[#2D2D2D] opacity-[40%]">
              You can ask us questions about your pet, and we will be happy to
              answer you!
            </p>
          </div>
          <a
            href="https://animaapp.com/?utm_source=figma-samples&utm_campaign=figma-lp-pets&utm_medium=figma-samples"
            target="_blank"
          >
            <button className="bg-[#F8D57E] px-[50px] py-[16px] rounded-[10px] font-Regular font-normal text-[18px] leading-[32px] text-center flex items-center text-[#2D2D2D]">
              Contact us
            </button>
          </a>
        </div>
        <div className="">
            <img src={Dog} alt="Dog"/>
        </div>
      </div>
    </section>
  );
}
