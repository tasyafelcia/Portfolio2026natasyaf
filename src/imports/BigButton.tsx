function Light() {
  return (
    <div className="relative rounded-[8.994px] shrink-0 size-[4.947px]" data-name="light" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\\'0 0 4.9467 4.9467\\\' xmlns=\\\'http://www.w3.org/2000/svg\\\' preserveAspectRatio=\\\'none\\\'><rect x=\\\'0\\\' y=\\\'0\\\' height=\\\'100%\\\' width=\\\'100%\\\' fill=\\\'url(%23grad)\\\' opacity=\\\'1\\\'/><defs><radialGradient id=\\\'grad\\\' gradientUnits=\\\'userSpaceOnUse\\\' cx=\\\'0\\\' cy=\\\'0\\\' r=\\\'10\\\' gradientTransform=\\\'matrix(-1.8105e-9 -0.49467 0.49467 -5.6582e-9 2.4734 4.9467)\\\'><stop stop-color=\\\'rgba(242,242,242,1)\\\' offset=\\\'0.14063\\\'/><stop stop-color=\\\'rgba(210,210,210,1)\\\' offset=\\\'0.47281\\\'/><stop stop-color=\\\'rgba(178,178,178,1)\\\' offset=\\\'0.805\\\'/><stop stop-color=\\\'rgba(148,148,148,1)\\\' offset=\\\'0.9025\\\'/><stop stop-color=\\\'rgba(117,117,117,1)\\\' offset=\\\'1\\\'/><stop stop-color=\\\'rgba(117,117,117,1)\\\' offset=\\\'1\\\'/></radialGradient></defs></svg>')" }}>
      <div className="absolute inset-[-0.45px] rounded-[inherit] shadow-[inset_0px_1.799px_1.124px_0px_rgba(0,0,0,0.1),inset_0px_0.45px_0.899px_0px_rgba(0,0,0,0.31)]" />
      <div aria-hidden="true" className="absolute border-[#949494] border-[0.45px] border-solid inset-[-0.45px] rounded-[9.443999999999999px]" />
    </div>
  );
}

function Inset() {
  return (
    <div className="bg-[#ececec] content-stretch flex items-center justify-center overflow-clip pointer-events-none relative rounded-[224.627px] shrink-0 size-[49.467px]" data-name="inset">
      <Light />
      <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_0.225px_1.124px_0px_rgba(0,0,0,0.14)]" />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-gradient-to-b from-[#f4f4f4] relative rounded-[10.793px] shrink-0 size-[65.207px] to-[#fefefe]" data-name="button">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[10.793px] py-[9.444px] relative rounded-[inherit] size-full">
        <Inset />
      </div>
      <div aria-hidden="true" className="absolute border-[3.148px] border-solid border-white inset-0 pointer-events-none rounded-[10.793px] shadow-[0px_0px_0.225px_0.225px_rgba(0,0,0,0.07),0px_0px_0.225px_0.675px_rgba(0,0,0,0.05),0px_2.698px_2.923px_-1.349px_rgba(0,0,0,0.25),0px_0.899px_3.598px_0.899px_rgba(0,0,0,0.12)]" />
    </div>
  );
}

export default function BigButton() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#e9e9e9] gap-[1.799px] items-start p-[5.396px] relative rounded-[15.29px] size-full to-white via-[#e9e9e9]" data-name="big-button">
      <div className="absolute left-1/2 size-[14.391px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="sound">
        <video autoPlay className="absolute max-w-none object-cover size-full" controlsList="nodownload" playsInline>
          <source src="/_videos/v1/7846856c902accdf5f77a6267549ca80829ca10a" />
        </video>
      </div>
      <Button />
    </div>
  );
}