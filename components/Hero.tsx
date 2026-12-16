function Hero() {
  return (
    <section className="py-24 px-6 ">
      <div className="flex flex-col gap-5 justify-center items-center text-center">
        <p className="text-sm text-[#8C8C8C]">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="text-[#333333] font-bold text-5xl max-w-3xl leading-[120%]">
          LoFi - Dummy Headling Goes Here
        </h1>
        <p className="text-[#737373] text-lg max-w-xl">
          Placeholder supporting copy for the dummy landing page. This text
          stands in for real messaging until content is finalized.
        </p>
        <div className="flex gap-3 justify-center items-center">
          <button className="bg-[#4D4D4D] text-white px-6 py-3 rounded-sm">
            Get Started
          </button>
          <button className="text-[#4D4D4D] border border-[#B3B3B3] px-6 py-3 rounded-sm">
            Learn More
          </button>
        </div>
        <div className="w-[1000px] h-[460px] bg-[#D9D9D9] text-[#8C8C8C] flex justify-center items-center">
          IMAGE PLACEHOLDER
        </div>
      </div>
    </section>
  );
}

export default Hero;
