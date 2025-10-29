"use client";
import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Header() {
     const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#141414] max-w-7xl w-full   mx-auto m-5 rounded-xl text-[#8f8f8f] py-4 px-8">
        <div className="flex justify-between items-center">
{/* title */}
        <h1 className="text-2xl text-[#d4d4d4] font-bold">Youthology</h1>
        {/* navigation links */}
        <ul className=" hidden md:flex space-x-4 text-sm">
            <li className="inline-block mr-4">WEIGHT LOSS</li>
            <li className="inline-block mr-4">HOW IT WORKS</li>
            <li className="inline-block mr-4">CONTACTS</li>
        </ul>
        {/* CTA button */}
        <div className="flex items-center space-x-4">
<Image 
    src="/logo.png" 
   alt="logo image" 
   width={30} 
   height={30}  
   className="hidden sm:block" />
            <button className="bg-[#fbfbfb] text-[#5f5f5f] px-4 py-1 rounded-full ">
                LogIn
                </button>

                {/* Mobile Menu Button */}
            <button
              className="md:hidden  text-[#8e8e8e] font-bold"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={28} />
            </button>
        </div>
        
        </div>

        {/* Sidebar Overlay (Mobile) */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/40 z-40 flex md:hidden">
            <div className="w-48 bg-[#1d1d1d] shadow-xl p-6 space-y-6 relative">
              {/* Close button */}
              <button
                className="absolute top-4 right-4 text-[#e7e6e7]"
                onClick={() => setIsOpen(false)}
              >
                <X size={28} />
              </button>

              {/* Sidebar Links */}
              <ul className="flex flex-col text-sm text-[#909090] space-y-4 mt-12 ">
                <li className="inline-block mr-4">WEIGHT LOSS</li>
                <li className="inline-block mr-4">HOW IT WORKS</li>
                <li className="inline-block mr-4">CONTACTS</li>
              </ul>
            </div>

            {/* Click outside closes sidebar */}
            <div
              className="flex-1"
              onClick={() => setIsOpen(false)}
            ></div>
          </div>
        )}
      
    </header>
  );
}