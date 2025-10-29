  "use client";

import Image from "next/image";

  export default function About() {
    return (
      <section className="w-full">
        <div className="bg-[#f4f0ed] w-full py-16 px-4 sm:px-20">
            <div className="flex flex-col sm:flex-row sm:justify-between text-center sm:text-left items-center sm:items-start">
              <h1 className="text-3xl sm:text-5xl   ">GLP-1 Injections <br/>always quality tested</h1>
             <button className="bg-[#fd5c2a] text-sm mt-3 text-[#641a11] py-2 px-5 rounded-full">
            Get Started
          </button>
            </div>
            <Image
              src="/img2.png"
              alt=" image"
             width={1300} 
             height={50}
            className="mx-auto mt-5 sm:mt-10" 
            />
          </div>
         <Image
              src="/img3.png"
              alt=" image"
             width={1300} 
             height={50}
            className="mx-auto mt-5 sm:mt-10" 
            />
      </section>
    );
  }