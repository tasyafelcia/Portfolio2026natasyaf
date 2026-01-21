import imgImg91921 from "figma:asset/d2e71780f040bd7538d3c1775479d11a8acba213.png";

function Hero1() {
  return (
    <div className="absolute h-[16px] left-[201px] opacity-60 top-[526px] w-[130.094px]" data-name="Hero">
      <p className="absolute css-4hzbpn font-['Montserrat:Bold',sans-serif] font-bold leading-[16px] left-[37px] text-[12px] text-white top-[-16px] tracking-[1.2px] w-[751px]">A product Designer, works end to end—from understanding user problems to crafting intuitive, scalable interfaces. I focus on turning complexity into clear experiences by balancing user needs, business goals, and thoughtful product decisions.</p>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="bg-[#121212] relative size-full" data-name="Hero">
      <div className="absolute h-[159.413px] left-[322px] rounded-[20px] top-[314px] w-[254px]" data-name="IMG_9192 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[20px]">
          <img alt="" className="absolute h-[112.53%] left-[-0.03%] max-w-none top-[-5.36%] w-[100.05%]" src={imgImg91921} />
        </div>
      </div>
      <p className="absolute css-4hzbpn font-['Montserrat:Regular',sans-serif] font-normal leading-[111px] left-[366.67px] text-[88.8px] text-center text-white top-[175px] tracking-[-2.22px] translate-x-[-50%] w-[1611.35px]">Hello</p>
      <p className="absolute css-4hzbpn font-['Montserrat:Regular',sans-serif] font-normal leading-[0] left-[597.67px] text-[88.8px] text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] text-white top-[251px] tracking-[-2.22px] translate-x-[-50%] w-[1611.35px]">
        <span className="leading-[111px]">{`I’m `}</span>
        <span className="font-['Montserrat:Bold',sans-serif] font-bold leading-[111px]">Natasya</span>
      </p>
      <p className="absolute css-4hzbpn font-['Montserrat:Bold',sans-serif] font-bold leading-[111px] left-[717.67px] text-[88.8px] text-center text-white top-[338px] tracking-[-2.22px] translate-x-[-50%] w-[1611.35px]">Felicia</p>
      <Hero1 />
    </div>
  );
}