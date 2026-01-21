import svgPaths from "./svg-fn58tyktih";

function Frame() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
      <div className="css-g0mm18 flex flex-col font-['Inter_Tight:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-shadow-[0px_1px_3px_#df571d] text-white tracking-[-0.22px]">
        <p className="css-ew64yg leading-[24px]">Book a call</p>
      </div>
      <div className="h-[6px] relative shrink-0 w-[3.5px]">
        <div className="absolute inset-[-45.83%_-107.14%_-79.16%_-107.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 13.5002">
            <g filter="url(#filter0_d_14_260)" id="Vector 3">
              <path d={svgPaths.p31b12d00} stroke="var(--stroke-0, #FFBC9F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="13.5002" id="filter0_d_14_260" width="11" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="1.5" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.875798 0 0 0 0 0.341037 0 0 0 0 0.114792 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_14_260" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_14_260" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function JuicyOnes() {
  return (
    <div className="bg-[#ff6321] content-stretch flex flex-col items-start overflow-clip px-[20px] py-[4px] relative rounded-[6px] shadow-[0px_0px_0px_1px_#cf4e17,0px_1px_3px_0px_rgba(0,0,0,0.1)] size-full" data-name="Juicy ones 3">
      <Frame />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0.75px_0px_rgba(255,255,255,0.12),inset_0px_-1px_0px_0px_#d95017]" />
    </div>
  );
}