"use client";

import Image from "next/image";

export default function Feature() {
    return (
      <section className="w-full">
        <div className="bg-[#f4f0ed] w-full py-16 px-4 sm:px-20">
            <div className="flex flex-col sm:flex-row sm:justify-between text-center sm:text-left items-center sm:items-start">
              <h1 className="text-3xl sm:text-5xl  text-[#0f0e0d] ">GLP-1 weight loss <br/>treatments</h1>
              <span>
                <p className="text-sm font-bold text-[#423f3b] ">We provide a variety of weight loss programs <br/>
                including semoglutide & tirzopatide
              </p>
              <button className="bg-[#121212] text-[#aeacad] text-sm py-2 px-6 mt-4 rounded-full ">Get Started</button>
              </span>
              
            </div>
            <Image
              src="/img1.png"
              alt=" image"
             width={1300} 
             height={50}
            className="mx-auto mt-5 sm:mt-10" 
            />
          </div>
        
      </section>
    );
  }