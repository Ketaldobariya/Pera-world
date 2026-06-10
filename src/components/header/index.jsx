import React from "react";
import Logo from "../../assets/logo/Logo.png";
export default function Header() {
  return (
    <header className="max-w-[1280px] mx-auto w-full">
      <div className="flex items-center justify-between py-[23px] px-[100px] max-mobile-sm:px-[20px] max-mobile-sm:py-[22.5px] w-full border-b-[1px] border-[#E5E5E5]">
            <div className="">
                <img className="max-w-[154px]" src={Logo} alt="Logo"/>
            </div>
            <div className="flex items-center gap-[30px] max-mobile-sm:hidden">
              <div className="font-Regular font-normal text-lg leading-8 tracking-normal text-[#2D2D2D] cursor-pointer  ">Sign Up</div>
              <div className="rounded-[10px] bg-[#3366FF] cursor-pointer hover:bg-[#5C85FF] duration-300 transition">
                <a href="https://animaapp.com/?utm_source=figma-samples&utm_campaign=figma-lp-pets&utm_medium=figma-samples" target="_blank">
                <button className=" px-[50px] py-[11px] opacity-0.1% font-Regular font-normal text-lg leading-8 tracking-normal text-center text-white">
                  Log in
                </button>
                </a>
              </div>
            </div>
      </div>
    </header>
  );
}
