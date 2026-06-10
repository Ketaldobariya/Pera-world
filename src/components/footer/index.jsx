import React from "react";
import Logo from "../../assets/logo/Logo.svg";
import C from "../../assets/images/C.svg";
import Facebook from "../../assets/images/Facebook.svg";
import Linkedin from "../../assets/images/Linkedin.svg";
import Instagram from "../../assets/images/Instagram.svg";
import Twitter from "../../assets/images/Twitter.svg";
export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto my-[70px] px-[80.5px]">
      <div className="flex  gap-[233px]">
        <div>
          <div className="mb-[75px]">
            <img src={Logo} alt="Logo" />
          </div>
          <div className="max-w-[469px] ">
            <p className="font-Regular font-normal text-lg leading-8 text-[#2D2D2D] mb-3">
              Updates right to your Inbox
            </p>
            <div className="flex gap-5 max-w-[456px] mb-[33px]">
              <input
                type="text"
                className="border-1 border-[#D0D0D0] px-[20px] py-[11px] w-[320px] rounded-[10px] font-Regular font-normal text-lg leading-8 text-[#2D2D2D] outline-none placeholder:font-Regular font-normal text-lg leading-8 text-[#2D2D2D]"
                placeholder="Email Address"
              />
              <div className="">
                <a href="https://www.animaapp.com/" target="_blank">
                  <button className="text-center w-[116px] py-[11px] px-[31.5px] bg-[#3366FF] font-Regular font-normal text-lg leading-8 text-[#FFFFFF] rounded-[10px]">
                    Send
                  </button>
                </a>
              </div>
            </div>
            <div className="flex gap-7.5 align-center">
              <div className="flex gap-[5px] items-center">
                <img className="w-[15px] h-[18px] " src={C} alt="C"/>
                <div className="font-Regular font-semibold text-lg leading-8 max-w-[144px] text-[#2D2D2D] whitespace-nowrap">PETWORLD 2022</div>
              </div>
              <div className="font-Regular font-semibold text-lg leading-8 text-[#2D2D2D] whitespace-nowrap">Privacy policy</div>
              <div className="font-Regular font-semibold text-lg leading-8 text-[#2D2D2D] whitespace-nowrap">Terms of use</div>
            </div>
          </div>
        </div>
        <div>
          <div className="flex gap-15 mb-[99px]">
            <div className="">
              <h2 className="font-Regular font-semibold text-lg leading-6 text-[#2D2D2D] mb-4">Our story</h2>
              <ul className="">
                <li className="font-Regular font-normal text-lg leading-6 text-[#2D2D2D] mb-4">FAQ</li>
                <li className="font-Regular font-normal text-lg leading-6 text-[#2D2D2D]">Contact</li>
              </ul>
            </div>
            <div className="">
              <h2 className="font-Regular font-semibold text-lg leading-6 text-[#2D2D2D] mb-4">Pet care</h2>
              <ul className="">
                <li className="font-Regular font-normal text-lg leading-6 text-[#2D2D2D] mb-4">Treatments</li>
                <li className="font-Regular font-normal text-lg leading-6 text-[#2D2D2D] mb-4">Health</li>
                <li className="font-Regular font-normal text-lg leading-6 text-[#2D2D2D]">Hygiene </li>
              </ul>
            </div>
            <div className="">
              <h2 className="font-Regular font-semibold text-lg leading-6 text-[#2D2D2D] mb-4">Shop</h2>
              <ul className="">
                <li className="font-Regular font-normal text-lg leading-6 text-[#2D2D2D] mb-4">Pet Food</li>
                <li className="font-Regular font-normal text-lg leading-6 text-[#2D2D2D] mb-4">Toys</li>
                <li className="font-Regular font-normal text-lg leading-6 text-[#2D2D2D]">Accessories</li>
              </ul>
            </div>
          </div>
          <div className="flex justify-end gap-5 items-center">
            <img src={Facebook} alt="Facebook"/>
            <img src={Linkedin} alt="Linkedin"/>
            <img src={Instagram} alt="Instagram"/>
            <img src={Twitter} alt="Twitter"/>
          </div>
        </div>
      </div>
    </footer>
  );
}
