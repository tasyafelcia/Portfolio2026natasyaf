import svgPaths from "./svg-irq7jx8g8";

function Button() {
  return (
    <div className="h-[34.241px] relative shrink-0 w-[33.253px]" data-name="button">
      <div className="absolute inset-[-10.51%_-13.52%_-15.76%_-13.52%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.2471 43.2351">
          <g filter="url(#filter0_dddd_14_268)" id="button">
            <rect fill="url(#paint0_linear_14_268)" height="34.241" rx="9.63856" width="33.253" x="4.49704" y="3.59763" />
            <rect height="31.3494" rx="8.19277" stroke="url(#paint1_linear_14_268)" strokeWidth="2.89157" width="30.3615" x="5.94282" y="5.04342" />
            <path d={svgPaths.p2b85f280} fill="var(--fill-0, #06071A)" id="Vector" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="43.235" id="filter0_dddd_14_268" width="42.2471" x="-1.78814e-07" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="dilate" radius="0.899408" result="effect1_dropShadow_14_268" />
              <feOffset dy="0.899408" />
              <feGaussianBlur stdDeviation="1.79882" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_14_268" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="erode" radius="1.34911" result="effect2_dropShadow_14_268" />
              <feOffset dy="2.69822" />
              <feGaussianBlur stdDeviation="1.46154" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="effect1_dropShadow_14_268" mode="normal" result="effect2_dropShadow_14_268" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="dilate" radius="0.674556" result="effect3_dropShadow_14_268" />
              <feOffset />
              <feGaussianBlur stdDeviation="0.112426" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
              <feBlend in2="effect2_dropShadow_14_268" mode="normal" result="effect3_dropShadow_14_268" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="dilate" radius="0.224852" result="effect4_dropShadow_14_268" />
              <feOffset />
              <feGaussianBlur stdDeviation="0.112426" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.07 0" />
              <feBlend in2="effect3_dropShadow_14_268" mode="normal" result="effect4_dropShadow_14_268" />
              <feBlend in="SourceGraphic" in2="effect4_dropShadow_14_268" mode="normal" result="shape" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_14_268" x1="21.1235" x2="21.1235" y1="3.59763" y2="37.8386">
              <stop stopColor="#F4F4F4" />
              <stop offset="1" stopColor="#FEFEFE" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_14_268" x1="21.1235" x2="21.1235" y1="3.59763" y2="37.8386">
              <stop stopColor="white" />
              <stop offset="1" stopColor="#ECECEC" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export default function IconButton() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#e9e9e9] items-start p-[3.373px] relative rounded-[13.012px] size-full to-white via-[#e9e9e9]" data-name="icon-button">
      <Button />
    </div>
  );
}