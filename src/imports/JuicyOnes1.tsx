import svgPaths from "./svg-ldx9j0m2r5";

function Calendar() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="calendar 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="calendar 1">
          <path d={svgPaths.p53e9200} id="Vector" stroke="var(--stroke-0, #9191A1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="css-g0mm18 flex flex-col font-['Inter_Tight:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-shadow-[0px_1px_3px_rgba(133,160,214,0.07)] text-white tracking-[-0.22px]">
        <p className="css-ew64yg leading-[24px]">Book a call</p>
      </div>
      <Calendar />
    </div>
  );
}

export default function JuicyOnes() {
  return (
    <div className="bg-[#060612] content-stretch flex flex-col items-start overflow-clip px-[16px] py-[4px] relative rounded-[6px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25),0px_0px_0px_1px_#2f2f37,0px_4px_4px_0px_rgba(0,0,0,0.25),0px_47.62px_46.233px_0px_rgba(15,15,15,0.4),0px_27.247px_26.453px_0px_rgba(15,15,15,0.34),0px_16.539px_16.057px_0px_rgba(15,15,15,0.29),0px_9.965px_9.675px_0px_rgba(15,15,15,0.25)] size-full" data-name="Juicy ones 1">
      <Frame />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0.75px_0px_rgba(255,255,255,0.07)]" />
    </div>
  );
}