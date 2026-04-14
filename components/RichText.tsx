import React from "react";

export default function RichText() {
  return (
    <section className="bg-black text-[#a9a9a9] py-12 md:py-0 w-full mt-[8%]">
      <div className="page-width text-center px-4">
        <div className="w-16 md:w-1/2 h-[3px] bg-white mx-auto mb-4 md:mb-6"></div>
        <h2 className="font-heading text-[2rem] md:text-[4rem] font-semibold tracking-[0.5px] mb-4 md:mb-6 leading-tight max-w-[800px] mx-auto text-white">
          Welcome to the grey area between fashion and streetwear.
        </h2>
        <div className="text-[1.2rem] md:text-[1.5rem] leading-[1.6] max-w-[700px] mx-auto mt-2 md:mt-4 font-sans font-light px-2 md:px-0">
          <p className="leading-relaxed text-left md:text-center">
            ＫＡＰڑا is a movement. We blend high-end fashion elements with the raw culture of the streets. Our garments are crafted carefully for those who want to stand out but fit effortlessly in.
          </p>
        </div>
      </div>
    </section>
  );
}