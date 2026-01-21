function Frame() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <div className="css-g0mm18 flex flex-col font-['Inter_Tight:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[11px] text-shadow-[0px_1px_2px_rgba(0,0,0,0.07)] tracking-[-0.22px]">
        <p className="css-ew64yg leading-[24px]">Download CV</p>
      </div>
    </div>
  );
}

export default function JuicyOnes() {
  return (
    <div className="bg-white relative rounded-[6px] size-full" data-name="Juicy ones 4">
      <div className="content-stretch flex flex-col items-start overflow-clip px-[20px] py-[4px] relative rounded-[inherit] size-full">
        <Frame />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_0px_0px_rgba(0,0,0,0.12)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.09)] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_3px_0px_rgba(11,19,36,0.07)]" />
    </div>
  );
}