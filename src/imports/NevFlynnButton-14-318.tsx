import svgPaths from "./svg-bh64lv20xm";

function Button() {
  return (
    <div className="bg-gradient-to-b from-[#f4f4f4] relative rounded-[10.12px] shrink-0 to-[#fefefe]" data-name="button">
      <div className="content-stretch flex gap-[8.096px] items-center justify-center overflow-clip px-[12.145px] py-[10.627px] relative rounded-[inherit]">
        <div className="relative shrink-0 size-[14px]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <path d={svgPaths.p2c2ef200} fill="var(--fill-0, #06071A)" id="Vector" />
          </svg>
        </div>
        <p className="css-ew64yg font-['Inter_Tight:SemiBold',sans-serif] leading-[1.1] not-italic relative shrink-0 text-[#06071a] text-[12.145px]">More Buttons</p>
      </div>
      <div aria-hidden="true" className="absolute border-[3.036px] border-solid border-white inset-0 pointer-events-none rounded-[10.12px] shadow-[0px_0px_0.225px_0.225px_rgba(0,0,0,0.07),0px_0px_0.225px_0.675px_rgba(0,0,0,0.05),0px_2.698px_2.923px_-1.349px_rgba(0,0,0,0.25),0px_0.899px_3.598px_0.899px_rgba(0,0,0,0.12)]" />
    </div>
  );
}

export default function NevFlynnButton() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#e9e9e9] items-start p-[3.542px] relative rounded-[13.663px] size-full to-white via-[#e9e9e9]" data-name="nev-flynn Button">
      <Button />
    </div>
  );
}