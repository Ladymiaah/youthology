"use client";

import { CheckCircle, MarsStroke } from "lucide-react";
import Image from "next/image";

export default function Herosection() {
  return (
    <section>
      <div className="px-8 sm:px-20 ">
        {/* Two-column layout: text left, image right. */}
        <div className="flex flex-col md:flex-row  gap-8 text-white">
          {/* Left: text (takes half width on md+) */}
          <div className="md:w-1/2 flex ">
          
            <div>
              {/* Rating section */}
               <span className="flex items-center gap-3 mt-5 sm:mt-10 mb-4 sm:mb-10">
  <Image
    src="/icon.png"
    alt="rating image"
    width={100}
    height={50}
    className="object-contain"
  />
  <p className="text-[#919191] font-bold whitespace-nowrap">
    5.0 Rating • 4k+ Reviews
  </p>
</span>

              <h2 className="text-3xl sm:text-6xl text-[#dcdcdc]  mb-2">Your Confidence Aweights with Youthology </h2>
              <span className="flex items-center space-x-6 mt-5 mb-6">
                <CheckCircle size={20} className="text-[#909090] text-sm bg-[#1e1e1e] rounded-full"/>
                    <p className="text-[#a0a0a0] ">
                    Personalized doctor-trusted treatment plans.
                     </p>
              </span>

               <span className="flex items-center space-x-6 mt-5 mb-6">
                <CheckCircle size={20} className="text-[#909090] text-sm bg-[#1e1e1e] rounded-full"/>
                    <p className="text-[#a0a0a0] ">
                   GLP-1s and medication kits tailed to your unique needs.
                     </p>
              </span>

               <span className="flex items-center space-x-6 mt-5 mb-6">
                <CheckCircle size={20} className="text-[#909090] text-sm bg-[#1e1e1e] rounded-full"/>
                    <p className="text-[#a0a0a0] ">
                   Ongoing care and check-ins included.100% online.
                     </p>
              </span>
              <div className="flex space-x-4 mt-4">
                <button className="bg-[#fd5c2a] text-sm  text-[#641a11] py-2 px-5 rounded-full  ">Get Started</button>
                <button className="border border-[#525252] text-sm text-[#a1a1a1] py-2 px-5 rounded-full ">See if you are eligible</button>
              </div>
            </div>
          </div>

          {/* Right: image (takes half width on md+).  */}
          <div className="md:w-1/2 relative  md:h-full">
            <Image
              src="/img.png"
              alt="Hero image"
             width={500} 
             height={100} 
            />
          </div>
        </div>
      </div>
    </section>
  );
}