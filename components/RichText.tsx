import React from "react";

export default function RichText() {
  return (
    <section className="bg-black text-[#a9a9a9] py-12 md:py-0 w-full mt-[8%]">
      <div className="page-width text-center px-6">
        <div className="w-20 h-[3px] bg-white mx-auto mb-6"></div>
        <h2 className="font-heading text-[1.5rem] md:text-[3.5rem] font-semibold tracking-[0.5px] mb-6 leading-tight max-w-[900px] mx-auto text-white">
          Welcome to the grey area between fashion and streetwear.
        </h2>
        <div className="text-[1.2rem] md:text-[1.6rem] leading-[1.8] max-w-[650px] mx-auto mt-4 font-sans font-light px-4">
          <p className="text-center">
            ＫＡＰڑا is a movement. We blend high-end fashion elements with the raw culture of the streets. Our garments are crafted carefully for those who want to stand out but fit effortlessly.
          </p>
        </div>
      </div>
    </section>
  );
}