import React from "react";
import Nestle from "../../../assets/images/Nestle.png"
import Apple from "../../../assets/images/Apple.png"
import Beco from "../../../assets/images/Beco.png"
import Amazon from "../../../assets/images/Amazon.png"
import Google from "../../../assets/images/Google.png"
import Walmart from "../../../assets/images/Walmart_logo 2.png"
import PetFood from "../../../assets/images/Pet food icon.png"
import Accessories from "../../../assets/images/Accessories icon.svg"
import Medical from "../../../assets/images/Medical icon.svg"
import Grooming from "../../../assets/images/Grooming icon.png"
export default function Logosection(){
    return(
        <section className="max-w-[1280px] mx-auto">
            <div className="flex items-center justify-center py-[80px] gap-[70px]">
                <div className="">
                    <img src={Nestle} alt="Nestle"/>
                </div>
                <div className="">
                    <img src={Apple} alt="Apple"/>
                </div>
                <div className="">
                    <img src={Beco} alt="Beco"/>
                </div>
                <div className="">
                    <img src={Amazon} alt="Amazon"/>
                </div>
                <div className="">
                    <img src={Google} alt="Google"/>
                </div>
                <div className="">
                    <img src={Walmart} alt="Walmart"/>
                </div>
            </div>
            <div className="bg-[#FFFFFF] my-[116px] mx-[90px]">
                <div className="grid grid-cols-4 gap-15 items-center">
                    <div>
                        <div className="flex justify-center items-center mb-10">
                            <img src={PetFood} alt="PetFood"/>
                        </div>
                        <div className="">
                            <h2 className="text-center mb-[15px] font-Regular text-[#2D2D2D] font-semibold text-lg leading-8">Best quality pet food</h2>
                           <p className="opacity-50 text-center text-[#2D2D2D] font-Regular font-normal text-lg leading-8">Super delicious food. Available in a range of delicious flavors.</p>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-center items-center mb-10">
                            <img src={Accessories} alt="Accessories"/>
                        </div>
                        <div className="">
                            <h2 className="text-center mb-[15px] font-Regular text-[#2D2D2D] font-semibold text-lg leading-8">Toys & Accessories</h2>
                           <p className="opacity-50 text-center text-[#2D2D2D] font-Regular font-normal text-lg leading-8">Soft toys, chew toys, and rope toys. Strong, interactive, and fun.</p>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-center items-center mb-10">
                            <img src={Medical} alt="Medical"/>
                        </div>
                        <div className="">
                            <h2 className="text-center mb-[15px] font-Regular text-[#2D2D2D] font-semibold text-lg leading-8">Pets medical care</h2>
                           <p className="opacity-50 text-center text-[#2D2D2D] font-Regular font-normal text-lg leading-8">You can get a wide range of great treatments for your dog.</p>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-center items-center mb-10">
                            <img src={Grooming} alt="Grooming"/>
                        </div>
                        <div className="">
                            <h2 className="text-center mb-[15px] font-Regular text-[#2D2D2D] font-semibold text-lg leading-8">Full service grooming</h2>
                           <p className="opacity-50 text-center text-[#2D2D2D] font-Regular font-normal text-lg leading-8">It's the right time to groom your dog with a variety of treatments.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
