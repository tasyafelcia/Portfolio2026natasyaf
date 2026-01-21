function Track() {
  return (
    <div className="absolute inset-[3.89px] rounded-[12.973px]" data-name="track" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\\'0 0 31.784 16.216\\\' xmlns=\\\'http://www.w3.org/2000/svg\\\' preserveAspectRatio=\\\'none\\\'><rect x=\\\'0\\\' y=\\\'0\\\' height=\\\'100%\\\' width=\\\'100%\\\' fill=\\\'url(%23grad)\\\' opacity=\\\'1\\\'/><defs><radialGradient id=\\\'grad\\\' gradientUnits=\\\'userSpaceOnUse\\\' cx=\\\'0\\\' cy=\\\'0\\\' r=\\\'10\\\' gradientTransform=\\\'matrix(-1.1633e-8 -1.6216 3.1784 -1.8548e-8 15.892 16.216)\\\'><stop stop-color=\\\'rgba(255,121,121,1)\\\' offset=\\\'0.125\\\'/><stop stop-color=\\\'rgba(255,110,77,1)\\\' offset=\\\'0.5625\\\'/><stop stop-color=\\\'rgba(255,105,55,1)\\\' offset=\\\'0.78125\\\'/><stop stop-color=\\\'rgba(255,99,33,1)\\\' offset=\\\'1\\\'/></radialGradient></defs></svg>')" }}>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0.649px_1.622px_0.324px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

export default function Toggle() {
  return (
    <div className="bg-gradient-to-b from-[#e9e9e9] relative rounded-[16.865px] size-full to-white via-[#e9e9e9]" data-name="toggle">
      <div className="absolute h-[10.378px] left-1/2 top-[calc(50%+0.32px)] translate-x-[-50%] translate-y-[-50%] w-[20.757px]" data-name="sound">
        <video autoPlay className="absolute max-w-none object-cover size-full" controlsList="nodownload" playsInline>
          <source src="/_videos/v1/5ea355e797b82a6bfce93737f561434fad5a1b8e" />
        </video>
      </div>
      <Track />
      <div className="absolute right-[3.89px] size-[16.865px] top-1/2 translate-y-[-50%]" data-name="knob">
        <div className="absolute inset-[-7.69%_-9.62%_-21.15%_-9.62%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1081 21.7297">
            <g filter="url(#filter0_dd_14_265)" id="knob">
              <circle cx="10.0541" cy="9.72973" fill="url(#paint0_linear_14_265)" r="8.43243" />
              <circle cx="10.0541" cy="9.72973" r="7.62162" stroke="url(#paint1_linear_14_265)" strokeWidth="1.62162" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="21.7297" id="filter0_dd_14_265" width="20.1081" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="erode" radius="0.324324" result="effect1_dropShadow_14_265" />
                <feOffset dy="1.94595" />
                <feGaussianBlur stdDeviation="0.972973" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_14_265" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset />
                <feGaussianBlur stdDeviation="0.648649" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                <feBlend in2="effect1_dropShadow_14_265" mode="normal" result="effect2_dropShadow_14_265" />
                <feBlend in="SourceGraphic" in2="effect2_dropShadow_14_265" mode="normal" result="shape" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_14_265" x1="10.0541" x2="10.0541" y1="1.2973" y2="18.1622">
                <stop stopColor="#EAEAEA" />
                <stop offset="1" stopColor="#F4F4F4" />
              </linearGradient>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_14_265" x1="10.0541" x2="10.0541" y1="1.2973" y2="18.1622">
                <stop stopColor="white" />
                <stop offset="1" stopColor="#ECECEC" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}