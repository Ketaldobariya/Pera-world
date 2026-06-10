import React from "react";
import Profile from "../../../assets/images/Profile.png"
import Quote from "../../../assets/images/Quote.svg"
export default function ProfileSection() {
    return(
        <section className="max-w-[1280px] mx-auto bg-[#ECE7FB] py-[50px]">
            <div className="flex items-center justify-center gap-[60px]">
                <div className="">
                    <img className="border-2 border-[#BCBCBC] rounded-[50%]" src={Profile} alt="Profile"/>
                </div>
                <div className="relative my-[51.23px] max-w-[418px]">
                    <div className="mb-10">
                        <img className="mb-5" src={Quote} alt="Quote"/>
                        <p className="font-Regular font-semibold leading-8 text-lg text-[#2D2D2D]">We love using 'PETWORLD' products.  Environmentally friendly and sustainable. <br/>We have the sustainable dog bowls and regularly use the mint scented poo bags which were all such great value for money.</p>
                    </div>
                    <span className="font-normal font-Regular text-lg leading-8 tracking-normal text-[#2D2D2D]">Dylan Shaw</span>
                </div>
            </div>
        </section>
    ); 
}