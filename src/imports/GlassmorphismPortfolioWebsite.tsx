import svgPaths from "./svg-s2g8alrass";
import imgImageGradientBackground from "figma:asset/610051ae63c9dfc88b6e6a1c1bf87b6891efd699.png";
import imgNoiseTexture from "figma:asset/eab278cc49b9b4ba8d41f111dcbb701f77d72537.png";
import imgImageAlexMorgan from "figma:asset/62cb8cfe63a399300ff7c65f8d8202a18f5c5847.png";
import imgImageNovaFinancial from "figma:asset/e26468e0159c228f6109a0199f177e942d569ddb.png";
import imgImageZenithOs from "figma:asset/40be090f4327cb11acafd061dc41978706936a08.png";
import imgApp from "figma:asset/28138b21d1966378dc07a22e9de79c6635f1c066.png";

function Container1() {
  return <div className="absolute bg-[#0f0f0f] h-[859.901px] left-0 top-0 w-[1236.809px]" data-name="Container" />;
}

function ImageGradientBackground() {
  return (
    <div className="absolute h-[945.891px] left-[-61.84px] opacity-90 top-[-43px] w-[1360.49px]" data-name="Image (Gradient Background)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageGradientBackground} />
    </div>
  );
}

function Container3() {
  return <div className="absolute h-[859.901px] left-0 top-0 w-[1236.809px]" data-name="Container" style={{ backgroundImage: "linear-gradient(145.191deg, rgba(21, 93, 252, 0.2) 0%, rgba(255, 105, 0, 0.1) 50%, rgba(89, 22, 139, 0.4) 100%)" }} />;
}

function Container4() {
  return <div className="absolute bg-[rgba(0,0,0,0.3)] h-[859.901px] left-0 top-0 w-[1236.809px]" data-name="Container" />;
}

function Container2() {
  return (
    <div className="absolute h-[859.901px] left-0 top-0 w-[1236.809px]" data-name="Container">
      <ImageGradientBackground />
      <Container3 />
      <Container4 />
    </div>
  );
}

function NoiseTexture() {
  return (
    <div className="absolute h-[859.901px] left-0 opacity-5 top-0 w-[1236.809px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[17.44%] left-0 max-w-none top-0 w-[12.13%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container5() {
  return <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0.1)] h-[859.901px] left-0 to-[rgba(0,0,0,0.6)] top-0 via-1/2 via-[rgba(0,0,0,0)] w-[1236.809px]" data-name="Container" />;
}

function Container() {
  return (
    <div className="absolute bg-black h-[859.901px] left-0 overflow-clip top-0 w-[1236.809px]" data-name="Container">
      <Container1 />
      <Container2 />
      <NoiseTexture />
      <Container5 />
    </div>
  );
}

function Hero1() {
  return (
    <div className="h-[16px] relative shadow-[0px_1px_4px_0px_rgba(0,0,0,0.15)] shrink-0 w-[55.557px]" data-name="Hero">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.6)] top-[0.62px] tracking-[1.2px] uppercase">Scroll</p>
      </div>
    </div>
  );
}

function Hero2() {
  return (
    <div className="bg-[rgba(255,255,255,0.4)] h-[47.991px] relative rounded-[20938700px] shrink-0 w-[0.995px]" data-name="Hero">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_1px_1px_1px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.995px] h-[71.987px] items-center left-[590.63px] top-[739.92px] w-[55.557px]" data-name="Container">
      <Hero1 />
      <Hero2 />
    </div>
  );
}

function ImageAlexMorgan() {
  return (
    <div className="absolute left-0 size-[116px] top-0" data-name="Image (Alex Morgan)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageAlexMorgan} />
    </div>
  );
}

function Container10() {
  return <div className="absolute bg-[rgba(23,23,23,0.1)] left-0 size-[116px] top-0" data-name="Container" />;
}

function Container9() {
  return (
    <div className="h-[116px] overflow-clip relative rounded-[20938700px] shrink-0 w-full" data-name="Container">
      <ImageAlexMorgan />
      <Container10 />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-0 pt-[5.996px] px-[5.996px] rounded-[20938700px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[127.993px] top-0" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgba(30, 144, 255, 0.2) 0%, rgba(255, 69, 0, 0.2) 100%)" }}>
      <Container9 />
    </div>
  );
}

function Hero3() {
  return (
    <div className="absolute content-stretch flex h-[35.998px] items-start left-0 shadow-[0px_3px_6px_0px_rgba(0,0,0,0.12)] top-0 w-[1151.991px]" data-name="Hero">
      <p className="css-4hzbpn flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[36px] min-h-px min-w-px not-italic relative text-[30px] text-white tracking-[-0.3545px]">Alex Morgan</p>
    </div>
  );
}

function Text() {
  return (
    <div className="absolute h-[16px] left-[15.99px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.15)] top-[6px] w-[145.387px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[12px] text-white top-[0.62px] tracking-[1.2px] uppercase">Product Designer</p>
    </div>
  );
}

function Hero4() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.2)] border-solid h-[29.241px] left-0 rounded-[20938700px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[47.99px] w-[178.616px]" data-name="Hero">
      <Text />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute h-[77.232px] left-0 top-[159.98px] w-[1151.991px]" data-name="Container">
      <Hero3 />
      <Hero4 />
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute content-stretch flex h-[70.514px] items-start left-0 shadow-[0px_3px_6px_0px_rgba(0,0,0,0.12)] top-[63.5px] w-[605.222px]" data-name="Text">
      <p className="bg-clip-text css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[66px] not-italic relative shrink-0 text-[60px] text-[rgba(0,0,0,0)] tracking-[-1.2363px]" style={{ WebkitTextFillColor: "transparent", backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(229, 229, 229) 50%, rgb(255, 255, 255) 100%)" }}>{`Business Strategy & UI.`}</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[132px] left-0 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15)] top-[277.21px] w-[1151.991px]" data-name="Heading 1">
      <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[66px] left-0 not-italic text-[60px] text-white top-[0.5px] tracking-[-1.2363px]">Bridging User Needs,</p>
      <Text1 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[77.983px] left-0 shadow-[0px_3px_6px_0px_rgba(0,0,0,0.12)] top-[433.21px] w-[671.992px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Light',sans-serif] font-light leading-[39px] left-0 not-italic text-[#e5e5e5] text-[24px] top-[-0.01px] tracking-[0.0703px] w-[631px]">I craft scalable design systems and intuitive digital experiences that solve complex problems with clarity and elegance.</p>
    </div>
  );
}

function NoiseTexture1() {
  return (
    <div className="absolute h-[47.981px] left-0 opacity-8 top-0 w-[203.197px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[312.62%] left-0 max-w-none top-0 w-[73.82%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container13() {
  return <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0.1)] h-[47.981px] left-0 to-[rgba(0,0,0,0)] top-0 w-[203.197px]" data-name="Container" />;
}

function Text2() {
  return (
    <div className="absolute content-stretch flex h-[23.996px] items-center left-[24px] top-[11.99px] w-[155.206px]" data-name="Text">
      <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-white tracking-[0.0875px]">View Selected Work</p>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-gradient-to-r border-[0.624px] border-[rgba(255,255,255,0.4)] border-solid from-[rgba(30,144,255,0.3)] h-[49.229px] left-0 overflow-clip rounded-[20938700px] shadow-[0px_4px_15px_0px_rgba(244,126,37,0.4)] to-[rgba(244,126,37,0.3)] top-0 w-[204.445px]" data-name="Button">
      <NoiseTexture1 />
      <Container13 />
      <Text2 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.4)]" />
    </div>
  );
}

function NoiseTexture2() {
  return (
    <div className="absolute h-[47.981px] left-0 opacity-8 top-0 w-[137.879px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[312.62%] left-0 max-w-none top-0 w-[108.79%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container14() {
  return <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0.1)] h-[47.981px] left-0 to-[rgba(0,0,0,0)] top-0 w-[137.879px]" data-name="Container" />;
}

function Text3() {
  return (
    <div className="absolute content-stretch flex h-[23.996px] items-center left-[24px] top-[11.99px] w-[89.888px]" data-name="Text">
      <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#e5e5e5] text-[16px] tracking-[0.0875px]">Contact Me</p>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[#262626] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[49.229px] left-[220.44px] overflow-clip rounded-[20938700px] shadow-[4px_4px_10px_0px_rgba(0,0,0,0.3),-4px_-4px_10px_0px_rgba(255,255,255,0.03)] top-0 w-[139.127px]" data-name="Button">
      <NoiseTexture2 />
      <Container14 />
      <Text3 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute h-[49.229px] left-0 top-[551.19px] w-[359.563px]" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[600.415px] left-[42.4px] top-[169.73px] w-[1151.991px]" data-name="Container">
      <Container8 />
      <Container11 />
      <Heading />
      <Paragraph />
      <Container12 />
    </div>
  );
}

function Hero() {
  return (
    <div className="absolute h-[859.901px] left-0 overflow-clip top-0 w-[1236.809px]" data-name="Hero">
      <Container />
      <Container6 />
      <Container7 />
    </div>
  );
}

function Container17() {
  return <div className="absolute bg-[#8ea8d5] left-[0.03px] opacity-90 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.447px] top-[0.03px]" data-name="Container" />;
}

function Container18() {
  return <div className="absolute bg-[#fe4b0a] left-[32.67px] opacity-76 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.146px] top-[0.18px]" data-name="Container" />;
}

function Container19() {
  return <div className="absolute bg-[#fdc910] left-[66.18px] opacity-46 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[26.127px] top-[1.19px]" data-name="Container" />;
}

function Container20() {
  return <div className="absolute bg-[#1e90ff] left-[98.92px] opacity-41 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[25.641px] top-[1.43px]" data-name="Container" />;
}

function Container21() {
  return <div className="absolute bg-[#ffd700] left-[130.07px] opacity-84 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.342px] top-[0.08px]" data-name="Container" />;
}

function Container22() {
  return <div className="absolute bg-[#d6618b] left-[162.52px] opacity-90 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.445px] top-[0.03px]" data-name="Container" />;
}

function Container23() {
  return <div className="absolute bg-[#7ea4df] left-[196.27px] opacity-44 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[25.944px] top-[1.28px]" data-name="Container" />;
}

function Container24() {
  return <div className="absolute bg-[#f58c23] h-[28.243px] left-[227.61px] opacity-80 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[0.13px] w-[28.253px]" data-name="Container" />;
}

function Container25() {
  return <div className="absolute bg-[#ff4800] left-[2.13px] opacity-30 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.244px] top-[34.63px]" data-name="Container" />;
}

function Container26() {
  return <div className="absolute bg-[#93aad2] left-[33.91px] opacity-42 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[25.677px] top-[33.91px]" data-name="Container" />;
}

function Container27() {
  return <div className="absolute bg-[#f47e25] left-[66.44px] opacity-41 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[25.621px] top-[33.94px]" data-name="Container" />;
}

function Container28() {
  return <div className="absolute bg-[#ff5d00] left-[99.55px] opacity-31 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.396px] top-[34.55px]" data-name="Container" />;
}

function Container29() {
  return <div className="absolute bg-[#ffcf00] left-[130.94px] opacity-51 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[26.602px] top-[33.45px]" data-name="Container" />;
}

function Container30() {
  return <div className="absolute bg-[#83a5dc] left-[162.53px] opacity-88 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.415px] top-[32.54px]" data-name="Container" />;
}

function Container31() {
  return <div className="absolute bg-[#dbc783] left-[195.03px] opacity-89 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.424px] top-[32.54px]" data-name="Container" />;
}

function Container32() {
  return <div className="absolute bg-[#388ffa] h-[27.99px] left-[227.74px] opacity-72 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[32.75px] w-[27.999px]" data-name="Container" />;
}

function Container33() {
  return <div className="absolute bg-[#f47e25] left-[0.59px] opacity-60 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[27.328px] top-[65.58px]" data-name="Container" />;
}

function Container34() {
  return <div className="absolute bg-[#f47e25] left-[34.64px] opacity-30 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.225px] top-[67.13px]" data-name="Container" />;
}

function Container35() {
  return <div className="absolute bg-[#f86c1d] left-[65.01px] opacity-94 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.48px] top-[65.01px]" data-name="Container" />;
}

function Container36() {
  return <div className="absolute bg-[#f47e25] left-[99.62px] opacity-30 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.244px] top-[67.12px]" data-name="Container" />;
}

function Container37() {
  return <div className="absolute bg-[#2490fe] left-[130.61px] opacity-59 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[27.256px] top-[65.62px]" data-name="Container" />;
}

function Container38() {
  return <div className="absolute bg-[#e4ca74] left-[163.71px] opacity-45 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[26.049px] top-[66.22px]" data-name="Container" />;
}

function Container39() {
  return <div className="absolute bg-[#488ff6] left-[195.17px] opacity-76 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.125px] top-[65.18px]" data-name="Container" />;
}

function Container40() {
  return <div className="absolute bg-[#908ad1] h-[28.466px] left-[227.5px] opacity-92 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[65.01px] w-[28.476px]" data-name="Container" />;
}

function Container41() {
  return <div className="absolute bg-[#f47e25] left-[2.14px] opacity-30 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.227px] top-[99.63px]" data-name="Container" />;
}

function Container42() {
  return <div className="absolute bg-[#1f90ff] left-[32.96px] opacity-64 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[27.582px] top-[97.95px]" data-name="Container" />;
}

function Container43() {
  return <div className="absolute bg-[#7d8cdd] left-[66.9px] opacity-34 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.698px] top-[99.39px]" data-name="Container" />;
}

function Container44() {
  return <div className="absolute bg-[#ff4500] left-[97.74px] opacity-72 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.009px] top-[97.74px]" data-name="Container" />;
}

function Container45() {
  return <div className="absolute bg-[#ffd100] left-[132.08px] opacity-31 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.331px] top-[99.58px]" data-name="Container" />;
}

function Container46() {
  return <div className="absolute bg-[#ec5462] left-[163.6px] opacity-47 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[26.283px] top-[98.6px]" data-name="Container" />;
}

function Container47() {
  return <div className="absolute bg-[#f4d24a] left-[197.05px] opacity-31 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.382px] top-[99.55px]" data-name="Container" />;
}

function Container48() {
  return <div className="absolute bg-[#e55971] h-[24.589px] left-[229.44px] opacity-33 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[99.45px] w-[24.597px]" data-name="Container" />;
}

function Container49() {
  return <div className="absolute bg-[#f79d1f] left-[0.03px] opacity-90 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.439px] top-[130.02px]" data-name="Container" />;
}

function Container50() {
  return <div className="absolute bg-[#f17f37] left-[33.24px] opacity-55 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[27.013px] top-[130.74px]" data-name="Container" />;
}

function Container51() {
  return <div className="absolute bg-[#f86d1e] left-[65.01px] opacity-93 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.473px] top-[130.01px]" data-name="Container" />;
}

function Container52() {
  return <div className="absolute bg-[#fa651a] left-[99.15px] opacity-38 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[25.191px] top-[131.65px]" data-name="Container" />;
}

function Container53() {
  return <div className="absolute bg-[#fdca0f] left-[131.16px] opacity-46 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[26.167px] top-[131.16px]" data-name="Container" />;
}

function Container54() {
  return <div className="absolute bg-[#f47d25] h-[24.258px] left-[164.61px] opacity-30 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[132.11px] w-[24.257px]" data-name="Container" />;
}

function Container55() {
  return <div className="absolute bg-[#bcbaad] left-[196.67px] opacity-37 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[25.128px] top-[131.68px]" data-name="Container" />;
}

function Container56() {
  return <div className="absolute bg-[#ffd100] h-[26.701px] left-[228.38px] opacity-52 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[130.89px] w-[26.71px]" data-name="Container" />;
}

function Container57() {
  return <div className="absolute bg-[#f47e25] left-[0.05px] opacity-87 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.402px] top-[162.54px]" data-name="Container" />;
}

function Container58() {
  return <div className="absolute bg-[#ffb600] left-[34.34px] opacity-35 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.825px] top-[164.33px]" data-name="Container" />;
}

function Container59() {
  return <div className="absolute bg-[#1f90ff] left-[65.55px] opacity-61 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[27.395px] top-[163.04px]" data-name="Container" />;
}

function Container60() {
  return <div className="absolute bg-[#ffd600] left-[98.16px] opacity-57 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[27.161px] top-[163.16px]" data-name="Container" />;
}

function Container61() {
  return <div className="absolute bg-[#f17f38] left-[132.1px] opacity-30 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.278px] top-[164.6px]" data-name="Container" />;
}

function Container62() {
  return <div className="absolute bg-[#808cdc] left-[162.53px] opacity-88 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.421px] top-[162.53px]" data-name="Container" />;
}

function Container63() {
  return <div className="absolute bg-[#3a93fa] left-[195.79px] opacity-54 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[26.898px] top-[163.29px]" data-name="Container" />;
}

function Container64() {
  return <div className="absolute bg-[#f86c1d] h-[25.535px] left-[228.97px] opacity-41 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[163.97px] w-[25.544px]" data-name="Container" />;
}

function Container65() {
  return <div className="absolute bg-[#f47e25] left-[1.52px] opacity-40 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[25.454px] top-[196.51px]" data-name="Container" />;
}

function Container66() {
  return <div className="absolute bg-[#1e90ff] left-[32.52px] opacity-91 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.455px] top-[195.01px]" data-name="Container" />;
}

function Container67() {
  return <div className="absolute bg-[#fc0] left-[65.14px] opacity-79 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.219px] top-[195.13px]" data-name="Container" />;
}

function Container68() {
  return <div className="absolute bg-[#ffd700] left-[97.66px] opacity-77 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.174px] top-[195.15px]" data-name="Container" />;
}

function Container69() {
  return <div className="absolute bg-[#f44e4b] left-[132.05px] opacity-31 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[24.387px] top-[197.04px]" data-name="Container" />;
}

function Container70() {
  return <div className="absolute bg-[#1e90ff] left-[162.61px] opacity-81 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[28.268px] top-[195.1px]" data-name="Container" />;
}

function Container71() {
  return <div className="absolute bg-[#1e90ff] left-[196.47px] opacity-41 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[25.544px] top-[196.47px]" data-name="Container" />;
}

function Container72() {
  return <div className="absolute bg-[#fa6118] h-[25.397px] left-[229.04px] opacity-39 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[196.54px] w-[25.406px]" data-name="Container" />;
}

function Container73() {
  return <div className="absolute bg-[#f58424] h-[28.049px] left-[0.23px] opacity-73 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[227.72px] w-[28.04px]" data-name="Container" />;
}

function Container74() {
  return <div className="absolute bg-[#ffd300] h-[26.867px] left-[33.32px] opacity-53 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[228.31px] w-[26.858px]" data-name="Container" />;
}

function Container75() {
  return <div className="absolute bg-[#8880d9] h-[25.818px] left-[66.34px] opacity-43 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[228.83px] w-[25.809px]" data-name="Container" />;
}

function Container76() {
  return <div className="absolute bg-[#ff4503] h-[27.709px] left-[97.89px] opacity-66 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[227.89px] w-[27.7px]" data-name="Container" />;
}

function Container77() {
  return <div className="absolute bg-[#438ff7] h-[24.346px] left-[132.07px] opacity-31 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[229.57px] w-[24.338px]" data-name="Container" />;
}

function Container78() {
  return <div className="absolute bg-[#ff4500] h-[26.626px] left-[163.43px] opacity-51 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[228.43px] w-[26.617px]" data-name="Container" />;
}

function Container79() {
  return <div className="absolute bg-[#fb6017] h-[25.009px] left-[196.74px] opacity-36 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[229.24px] w-[25.001px]" data-name="Container" />;
}

function Container80() {
  return <div className="absolute bg-[#917dd3] left-[228.89px] opacity-42 rounded-[2px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] size-[25.701px] top-[228.89px]" data-name="Container" />;
}

function PixelGrid() {
  return (
    <div className="h-[255.995px] relative shrink-0 w-full" data-name="PixelGrid">
      <Container17 />
      <Container18 />
      <Container19 />
      <Container20 />
      <Container21 />
      <Container22 />
      <Container23 />
      <Container24 />
      <Container25 />
      <Container26 />
      <Container27 />
      <Container28 />
      <Container29 />
      <Container30 />
      <Container31 />
      <Container32 />
      <Container33 />
      <Container34 />
      <Container35 />
      <Container36 />
      <Container37 />
      <Container38 />
      <Container39 />
      <Container40 />
      <Container41 />
      <Container42 />
      <Container43 />
      <Container44 />
      <Container45 />
      <Container46 />
      <Container47 />
      <Container48 />
      <Container49 />
      <Container50 />
      <Container51 />
      <Container52 />
      <Container53 />
      <Container54 />
      <Container55 />
      <Container56 />
      <Container57 />
      <Container58 />
      <Container59 />
      <Container60 />
      <Container61 />
      <Container62 />
      <Container63 />
      <Container64 />
      <Container65 />
      <Container66 />
      <Container67 />
      <Container68 />
      <Container69 />
      <Container70 />
      <Container71 />
      <Container72 />
      <Container73 />
      <Container74 />
      <Container75 />
      <Container76 />
      <Container77 />
      <Container78 />
      <Container79 />
      <Container80 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-start left-[832.01px] pb-0 pt-[31.991px] px-[31.991px] rounded-[16px] size-[319.976px] top-[111.95px]" data-name="Container">
      <PixelGrid />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_2px_10px_0px_black,inset_0px_0px_0px_1px_rgba(255,255,255,0.05)]" />
    </div>
  );
}

function Container82() {
  return <div className="bg-[#404040] h-[1.999px] shrink-0 w-[47.991px]" data-name="Container" />;
}

function Text4() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[78.617px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#a1a1a1] text-[14px] top-[0.87px] tracking-[1.4px] uppercase">About Me</p>
      </div>
    </div>
  );
}

function Introduction1() {
  return (
    <div className="absolute content-stretch flex gap-[11.993px] h-[19.998px] items-center left-0 top-0 w-[544px]" data-name="Introduction">
      <Container82 />
      <Text4 />
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute content-stretch flex h-[42.433px] items-start left-0 top-[46.25px] w-[277.212px]" data-name="Text">
      <p className="css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[45px] not-italic relative shrink-0 text-[#737373] text-[36px] tracking-[0.3691px]">{`it's how it works.`}</p>
    </div>
  );
}

function Introduction2() {
  return (
    <div className="absolute h-[89.996px] left-0 top-[51.99px] w-[544px]" data-name="Introduction">
      <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[45px] left-0 not-italic text-[#f5f5f5] text-[36px] top-[0.25px] tracking-[0.3691px]">Design is not just how it looks,</p>
      <Text5 />
    </div>
  );
}

function BoldText() {
  return (
    <div className="absolute content-stretch flex h-[21.217px] items-start left-[387.11px] top-[32.99px] w-[122.055px]" data-name="Bold Text">
      <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[29.25px] not-italic relative shrink-0 text-[18px] text-white tracking-[-0.4395px]">creative vision</p>
    </div>
  );
}

function BoldText1() {
  return (
    <div className="absolute content-stretch flex h-[21.217px] items-start left-0 top-[62.23px] w-[157.439px]" data-name="Bold Text">
      <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[29.25px] not-italic relative shrink-0 text-[18px] text-white tracking-[-0.4395px]">technical feasibility</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[87.724px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Light',sans-serif] font-light leading-[29.25px] left-0 not-italic text-[#d4d4d4] text-[18px] top-[0.74px] tracking-[-0.4395px] w-[516px]">I am a Product Designer with a background in Computer Science. This duality allows me to bridge the gap between</p>
      <BoldText />
      <p className="absolute css-ew64yg font-['Inter:Light',sans-serif] font-light leading-[29.25px] left-[509.16px] not-italic text-[#d4d4d4] text-[18px] top-[29.99px] tracking-[-0.4395px]">and</p>
      <BoldText1 />
      <p className="absolute css-ew64yg font-['Inter:Light',sans-serif] font-light leading-[29.25px] left-[157.44px] not-italic text-[#d4d4d4] text-[18px] top-[59.23px] tracking-[-0.4395px]">.</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[116.965px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Light',sans-serif] font-light leading-[29.25px] left-0 not-italic text-[#d4d4d4] text-[18px] top-[0.74px] tracking-[-0.4395px] w-[522px]">With over 5 years of experience in SaaS and Fintech, I focus on removing friction and creating systems that empower users. My approach combines data-driven insights with a meticulous eye for interaction design.</p>
    </div>
  );
}

function Introduction3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[23.996px] h-[228.684px] items-start left-0 top-[173.98px] w-[544px]" data-name="Introduction">
      <Paragraph1 />
      <Paragraph2 />
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[15.99px] size-[11.993px] top-[11.99px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9929 11.9929">
        <g clipPath="url(#clip0_1_865)" id="Icon">
          <path d={svgPaths.p1c0f1500} id="Vector" stroke="var(--stroke-0, #E5E5E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999408" />
        </g>
        <defs>
          <clipPath id="clip0_1_865">
            <rect fill="white" height="11.9929" width="11.9929" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function NoiseTexture3() {
  return (
    <div className="absolute h-[35.988px] left-0 opacity-4 top-0 w-[133.921px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[416.8%] left-0 max-w-none top-0 w-[112.01%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="absolute h-[19.998px] left-[35.98px] top-[8px] w-[81.951px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#e5e5e5] text-[14px] top-[0.25px] tracking-[-0.1504px]">Fast Learner</p>
    </div>
  );
}

function Container83() {
  return (
    <div className="absolute bg-[#262626] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[37.236px] left-0 overflow-clip rounded-[20938700px] shadow-[2px_2px_4px_0px_rgba(0,0,0,0.5),-2px_-2px_4px_0px_rgba(255,255,255,0.05)] top-0 w-[135.169px]" data-name="Container">
      <Icon />
      <NoiseTexture3 />
      <Text6 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[15.99px] size-[11.993px] top-[11.99px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9929 11.9929">
        <g clipPath="url(#clip0_1_861)" id="Icon">
          <path d={svgPaths.p370b4d00} id="Vector" stroke="var(--stroke-0, #E5E5E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999408" />
          <path d={svgPaths.p16a5cf80} id="Vector_2" stroke="var(--stroke-0, #E5E5E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999408" />
        </g>
        <defs>
          <clipPath id="clip0_1_861">
            <rect fill="white" height="11.9929" width="11.9929" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function NoiseTexture4() {
  return (
    <div className="absolute h-[35.988px] left-0 opacity-4 top-0 w-[114.42px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[416.8%] left-0 max-w-none top-0 w-[131.1%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="absolute h-[19.998px] left-[35.98px] top-[8px] w-[62.451px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#e5e5e5] text-[14px] top-[0.25px] tracking-[-0.1504px]">Technical</p>
    </div>
  );
}

function Container84() {
  return (
    <div className="absolute bg-[#262626] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[37.236px] left-[151.16px] overflow-clip rounded-[20938700px] shadow-[2px_2px_4px_0px_rgba(0,0,0,0.5),-2px_-2px_4px_0px_rgba(255,255,255,0.05)] top-0 w-[115.668px]" data-name="Container">
      <Icon1 />
      <NoiseTexture4 />
      <Text7 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[15.99px] size-[11.993px] top-[11.99px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9929 11.9929">
        <g id="Icon">
          <path d={svgPaths.p231ce880} id="Vector" stroke="var(--stroke-0, #E5E5E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999408" />
          <path d={svgPaths.p18e896f0} id="Vector_2" stroke="var(--stroke-0, #E5E5E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999408" />
        </g>
      </svg>
    </div>
  );
}

function NoiseTexture5() {
  return (
    <div className="absolute h-[35.988px] left-0 opacity-4 top-0 w-[102.954px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[416.8%] left-0 max-w-none top-0 w-[145.7%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="absolute h-[19.998px] left-[35.98px] top-[8px] w-[50.984px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#e5e5e5] text-[14px] top-[0.25px] tracking-[-0.1504px]">Curious</p>
    </div>
  );
}

function Container85() {
  return (
    <div className="absolute bg-[#262626] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[37.236px] left-[282.82px] overflow-clip rounded-[20938700px] shadow-[2px_2px_4px_0px_rgba(0,0,0,0.5),-2px_-2px_4px_0px_rgba(255,255,255,0.05)] top-0 w-[104.202px]" data-name="Container">
      <Icon2 />
      <NoiseTexture5 />
      <Text8 />
    </div>
  );
}

function Introduction4() {
  return (
    <div className="absolute h-[37.236px] left-0 top-[442.66px] w-[544px]" data-name="Introduction">
      <Container83 />
      <Container84 />
      <Container85 />
    </div>
  );
}

function Container87() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container88() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container89() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container90() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container91() {
  return <div className="absolute left-[27.67px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container92() {
  return <div className="absolute left-[23.59px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container93() {
  return <div className="absolute left-[19.51px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container94() {
  return <div className="absolute left-[15.42px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container95() {
  return <div className="absolute left-[11.34px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container96() {
  return <div className="absolute left-[7.26px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container97() {
  return <div className="absolute left-[3.18px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container98() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-0" data-name="Container" />;
}

function Container99() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container100() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container101() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container102() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container103() {
  return <div className="absolute left-[27.67px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container104() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container105() {
  return <div className="absolute left-[19.51px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container106() {
  return <div className="absolute left-[15.42px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container107() {
  return <div className="absolute left-[11.34px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container108() {
  return <div className="absolute bg-white left-[7.26px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container109() {
  return <div className="absolute left-[3.18px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container110() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[4.99px]" data-name="Container" />;
}

function Container111() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container112() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container113() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container114() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container115() {
  return <div className="absolute left-[27.67px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container116() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container117() {
  return <div className="absolute left-[19.51px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container118() {
  return <div className="absolute left-[15.42px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container119() {
  return <div className="absolute left-[11.34px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container120() {
  return <div className="absolute bg-white left-[7.26px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container121() {
  return <div className="absolute left-[3.18px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container122() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[9.98px]" data-name="Container" />;
}

function Container123() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container124() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container125() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container126() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container127() {
  return <div className="absolute left-[27.67px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container128() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container129() {
  return <div className="absolute bg-white left-[19.51px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container130() {
  return <div className="absolute bg-white left-[15.42px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container131() {
  return <div className="absolute bg-white left-[11.34px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container132() {
  return <div className="absolute bg-white left-[7.26px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container133() {
  return <div className="absolute bg-white left-[3.18px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container134() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[14.98px]" data-name="Container" />;
}

function Container135() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container136() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container137() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container138() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container139() {
  return <div className="absolute left-[27.67px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container140() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container141() {
  return <div className="absolute bg-white left-[19.51px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container142() {
  return <div className="absolute bg-white left-[15.42px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container143() {
  return <div className="absolute bg-white left-[11.34px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container144() {
  return <div className="absolute bg-white left-[7.26px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container145() {
  return <div className="absolute bg-white left-[3.18px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container146() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[19.97px]" data-name="Container" />;
}

function Container147() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container148() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container149() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container150() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container151() {
  return <div className="absolute bg-white left-[27.67px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container152() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container153() {
  return <div className="absolute bg-white left-[19.51px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container154() {
  return <div className="absolute bg-white left-[15.42px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container155() {
  return <div className="absolute bg-white left-[11.34px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container156() {
  return <div className="absolute bg-white left-[7.26px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container157() {
  return <div className="absolute bg-white left-[3.18px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container158() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[24.96px]" data-name="Container" />;
}

function Container159() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container160() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container161() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container162() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container163() {
  return <div className="absolute bg-white left-[27.67px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container164() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container165() {
  return <div className="absolute bg-white left-[19.51px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container166() {
  return <div className="absolute bg-white left-[15.42px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container167() {
  return <div className="absolute bg-white left-[11.34px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container168() {
  return <div className="absolute bg-white left-[7.26px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container169() {
  return <div className="absolute bg-white left-[3.18px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container170() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[29.95px]" data-name="Container" />;
}

function Container171() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container172() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container173() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container174() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container175() {
  return <div className="absolute bg-white left-[27.67px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container176() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container177() {
  return <div className="absolute bg-white left-[19.51px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container178() {
  return <div className="absolute bg-white left-[15.42px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container179() {
  return <div className="absolute bg-white left-[11.34px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container180() {
  return <div className="absolute bg-white left-[7.26px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container181() {
  return <div className="absolute bg-white left-[3.18px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container182() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[34.95px]" data-name="Container" />;
}

function Container183() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container184() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container185() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container186() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container187() {
  return <div className="absolute left-[27.67px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container188() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container189() {
  return <div className="absolute bg-white left-[19.51px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container190() {
  return <div className="absolute bg-white left-[15.42px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container191() {
  return <div className="absolute bg-white left-[11.34px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container192() {
  return <div className="absolute bg-white left-[7.26px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container193() {
  return <div className="absolute left-[3.18px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container194() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[39.94px]" data-name="Container" />;
}

function Container195() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container196() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container197() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container198() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container199() {
  return <div className="absolute left-[27.67px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container200() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container201() {
  return <div className="absolute left-[19.51px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container202() {
  return <div className="absolute left-[15.42px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container203() {
  return <div className="absolute left-[11.34px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container204() {
  return <div className="absolute bg-white left-[7.26px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container205() {
  return <div className="absolute left-[3.18px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container206() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[44.93px]" data-name="Container" />;
}

function Container207() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container208() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container209() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container210() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container211() {
  return <div className="absolute left-[27.67px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container212() {
  return <div className="absolute bg-white left-[23.59px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container213() {
  return <div className="absolute bg-white left-[19.51px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container214() {
  return <div className="absolute left-[15.42px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container215() {
  return <div className="absolute left-[11.34px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container216() {
  return <div className="absolute left-[7.26px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container217() {
  return <div className="absolute left-[3.18px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container218() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[49.92px]" data-name="Container" />;
}

function Container219() {
  return <div className="absolute left-[43.99px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container220() {
  return <div className="absolute left-[39.92px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container221() {
  return <div className="absolute left-[35.83px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container222() {
  return <div className="absolute left-[31.76px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container223() {
  return <div className="absolute left-[27.67px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container224() {
  return <div className="absolute left-[23.59px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container225() {
  return <div className="absolute left-[19.51px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container226() {
  return <div className="absolute left-[15.42px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container227() {
  return <div className="absolute left-[11.34px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container228() {
  return <div className="absolute left-[7.26px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container229() {
  return <div className="absolute left-[3.18px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function Container230() {
  return <div className="absolute left-[-0.91px] rounded-[0.5px] size-[3.998px] top-[54.91px]" data-name="Container" />;
}

function CardBunny1() {
  return (
    <div className="h-[58.911px] relative shrink-0 w-full" data-name="CardBunny">
      <Container87 />
      <Container88 />
      <Container89 />
      <Container90 />
      <Container91 />
      <Container92 />
      <Container93 />
      <Container94 />
      <Container95 />
      <Container96 />
      <Container97 />
      <Container98 />
      <Container99 />
      <Container100 />
      <Container101 />
      <Container102 />
      <Container103 />
      <Container104 />
      <Container105 />
      <Container106 />
      <Container107 />
      <Container108 />
      <Container109 />
      <Container110 />
      <Container111 />
      <Container112 />
      <Container113 />
      <Container114 />
      <Container115 />
      <Container116 />
      <Container117 />
      <Container118 />
      <Container119 />
      <Container120 />
      <Container121 />
      <Container122 />
      <Container123 />
      <Container124 />
      <Container125 />
      <Container126 />
      <Container127 />
      <Container128 />
      <Container129 />
      <Container130 />
      <Container131 />
      <Container132 />
      <Container133 />
      <Container134 />
      <Container135 />
      <Container136 />
      <Container137 />
      <Container138 />
      <Container139 />
      <Container140 />
      <Container141 />
      <Container142 />
      <Container143 />
      <Container144 />
      <Container145 />
      <Container146 />
      <Container147 />
      <Container148 />
      <Container149 />
      <Container150 />
      <Container151 />
      <Container152 />
      <Container153 />
      <Container154 />
      <Container155 />
      <Container156 />
      <Container157 />
      <Container158 />
      <Container159 />
      <Container160 />
      <Container161 />
      <Container162 />
      <Container163 />
      <Container164 />
      <Container165 />
      <Container166 />
      <Container167 />
      <Container168 />
      <Container169 />
      <Container170 />
      <Container171 />
      <Container172 />
      <Container173 />
      <Container174 />
      <Container175 />
      <Container176 />
      <Container177 />
      <Container178 />
      <Container179 />
      <Container180 />
      <Container181 />
      <Container182 />
      <Container183 />
      <Container184 />
      <Container185 />
      <Container186 />
      <Container187 />
      <Container188 />
      <Container189 />
      <Container190 />
      <Container191 />
      <Container192 />
      <Container193 />
      <Container194 />
      <Container195 />
      <Container196 />
      <Container197 />
      <Container198 />
      <Container199 />
      <Container200 />
      <Container201 />
      <Container202 />
      <Container203 />
      <Container204 />
      <Container205 />
      <Container206 />
      <Container207 />
      <Container208 />
      <Container209 />
      <Container210 />
      <Container211 />
      <Container212 />
      <Container213 />
      <Container214 />
      <Container215 />
      <Container216 />
      <Container217 />
      <Container218 />
      <Container219 />
      <Container220 />
      <Container221 />
      <Container222 />
      <Container223 />
      <Container224 />
      <Container225 />
      <Container226 />
      <Container227 />
      <Container228 />
      <Container229 />
      <Container230 />
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex flex-col h-[47.991px] items-start relative w-full" data-name="Container">
      <CardBunny1 />
    </div>
  );
}

function CardBunny() {
  return (
    <div className="absolute content-stretch flex flex-col h-[47.991px] items-start left-0 overflow-clip pl-[377.035px] pr-[118.973px] py-0 rounded-bl-[32px] rounded-br-[32px] top-[495.89px] w-[544px]" data-name="CardBunny">
      <div className="flex items-center justify-center relative shrink-0 w-full">
        <div className="flex-none rotate-[180deg] w-full">
          <Container86 />
        </div>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="absolute h-[543.883px] left-0 overflow-clip rounded-[32px] top-0 w-[544px]" data-name="Container">
      <Introduction1 />
      <Introduction2 />
      <Introduction3 />
      <Introduction4 />
      <CardBunny />
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[543.883px] relative shrink-0 w-full" data-name="Container">
      <Container16 />
      <Container81 />
    </div>
  );
}

function Introduction() {
  return (
    <div className="absolute content-stretch flex flex-col h-[800.492px] items-start left-0 pb-[0.624px] pl-[42.404px] pr-[42.414px] pt-[127.993px] top-[859.9px] w-[1236.809px]" data-name="Introduction">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.03)] border-b-[0.624px] border-solid inset-0 pointer-events-none" />
      <Container15 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute font-['Inter:Bold',sans-serif] font-bold h-[96.002px] leading-[48px] left-0 not-italic text-[48px] text-center text-white top-0 tracking-[0.3516px] w-[767.994px]" data-name="Heading 2">
      <p className="absolute css-ew64yg left-[383.69px] top-[0.63px] translate-x-[-50%]">{`Let's build something`}</p>
      <p className="absolute css-ew64yg left-[384.43px] top-[48.63px] translate-x-[-50%]">meaningful together.</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[83.98px] left-[96px] top-[127.99px] w-[575.991px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Regular',sans-serif] font-normal leading-[28px] left-[288.41px] not-italic text-[#a1a1a1] text-[18px] text-center top-[0.12px] tracking-[-0.4395px] translate-x-[-50%] w-[558px]">{`I'm currently available for full-time roles and select freelance projects. Feel free to reach out if you have a project in mind or just want to say hello.`}</p>
    </div>
  );
}

function NoiseTexture6() {
  return (
    <div className="absolute h-[47.981px] left-0 opacity-8 top-0 w-[227.407px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[312.62%] left-0 max-w-none top-0 w-[65.96%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container233() {
  return <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0.1)] h-[47.981px] left-0 to-[rgba(0,0,0,0)] top-0 w-[227.407px]" data-name="Container" />;
}

function Icon3() {
  return (
    <div className="absolute left-[163.43px] size-[15.991px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9905 15.9905">
        <g clipPath="url(#clip0_1_844)" id="Icon">
          <path d={svgPaths.p1c175080} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          <path d={svgPaths.pd11f000} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
        </g>
        <defs>
          <clipPath id="clip0_1_844">
            <rect fill="white" height="15.9905" width="15.9905" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="absolute h-[23.996px] left-[24px] top-[11.99px] w-[179.416px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[78px] not-italic text-[16px] text-center text-white top-[-0.5px] tracking-[0.0875px] translate-x-[-50%]">hello@example.com</p>
      <Icon3 />
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-gradient-to-r border-[0.624px] border-[rgba(255,255,255,0.4)] border-solid from-[rgba(30,144,255,0.3)] h-[49.229px] left-[160.72px] overflow-clip rounded-[20938700px] shadow-[0px_4px_15px_0px_rgba(244,126,37,0.4)] to-[rgba(244,126,37,0.3)] top-0 w-[228.655px]" data-name="Button">
      <NoiseTexture6 />
      <Container233 />
      <Text9 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.4)]" />
    </div>
  );
}

function NoiseTexture7() {
  return (
    <div className="absolute h-[47.981px] left-0 opacity-8 top-0 w-[192.647px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[312.62%] left-0 max-w-none top-0 w-[77.86%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container234() {
  return <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0.1)] h-[47.981px] left-0 to-[rgba(0,0,0,0)] top-0 w-[192.647px]" data-name="Container" />;
}

function Icon4() {
  return (
    <div className="absolute left-[128.67px] size-[15.991px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9905 15.9905">
        <g clipPath="url(#clip0_1_836)" id="Icon">
          <path d={svgPaths.paf8ef00} id="Vector" stroke="var(--stroke-0, #E5E5E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          <path d={svgPaths.p3df2ac70} id="Vector_2" stroke="var(--stroke-0, #E5E5E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          <path d={svgPaths.p5a84a00} id="Vector_3" stroke="var(--stroke-0, #E5E5E5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
        </g>
        <defs>
          <clipPath id="clip0_1_836">
            <rect fill="white" height="15.9905" width="15.9905" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="absolute h-[23.996px] left-[24px] top-[11.99px] w-[144.656px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[60.5px] not-italic text-[#e5e5e5] text-[16px] text-center top-[-0.5px] tracking-[0.0875px] translate-x-[-50%]">LinkedIn Profile</p>
      <Icon4 />
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-[#262626] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[49.229px] left-[413.37px] overflow-clip rounded-[20938700px] shadow-[4px_4px_10px_0px_rgba(0,0,0,0.3),-4px_-4px_10px_0px_rgba(255,255,255,0.03)] top-0 w-[193.895px]" data-name="Button">
      <NoiseTexture7 />
      <Container234 />
      <Text10 />
    </div>
  );
}

function Container232() {
  return (
    <div className="absolute h-[49.229px] left-0 top-[259.96px] w-[767.994px]" data-name="Container">
      <Button2 />
      <Button3 />
    </div>
  );
}

function Container235() {
  return <div className="absolute left-0 size-[298.75px] top-0" data-name="Container" style={{ backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.03) 0.33473%, rgba(0, 0, 0, 0) 0.33473%), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 0.33473%, rgba(0, 0, 0, 0) 0.33473%)" }} />;
}

function Container237() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container238() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container239() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container240() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container241() {
  return <div className="absolute left-[53.94px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container242() {
  return <div className="absolute left-[67.42px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container243() {
  return <div className="absolute left-[80.91px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container244() {
  return <div className="absolute left-[94.39px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container245() {
  return <div className="absolute left-[107.88px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container246() {
  return <div className="absolute left-[121.36px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container247() {
  return <div className="absolute left-[134.85px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container248() {
  return <div className="absolute left-[148.33px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container249() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container250() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container251() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container252() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-0" data-name="Container" />;
}

function Container253() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container254() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container255() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container256() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container257() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container258() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container259() {
  return <div className="absolute left-[80.91px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container260() {
  return <div className="absolute left-[94.39px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container261() {
  return <div className="absolute left-[107.88px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container262() {
  return <div className="absolute left-[121.36px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container263() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container264() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container265() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container266() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container267() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container268() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[13.48px]" data-name="Container" />;
}

function Container269() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container270() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container271() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container272() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container273() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container274() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container275() {
  return <div className="absolute left-[80.91px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container276() {
  return <div className="absolute left-[94.39px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container277() {
  return <div className="absolute left-[107.88px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container278() {
  return <div className="absolute left-[121.36px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container279() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container280() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container281() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container282() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container283() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container284() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[26.97px]" data-name="Container" />;
}

function Container285() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container286() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container287() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container288() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container289() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container290() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container291() {
  return <div className="absolute left-[80.91px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container292() {
  return <div className="absolute left-[94.39px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container293() {
  return <div className="absolute left-[107.88px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container294() {
  return <div className="absolute left-[121.36px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container295() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container296() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container297() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container298() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container299() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container300() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[40.45px]" data-name="Container" />;
}

function Container301() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container302() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container303() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container304() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container305() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container306() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container307() {
  return <div className="absolute left-[80.91px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container308() {
  return <div className="absolute left-[94.39px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container309() {
  return <div className="absolute left-[107.88px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container310() {
  return <div className="absolute left-[121.36px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container311() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container312() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container313() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container314() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container315() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container316() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[53.94px]" data-name="Container" />;
}

function Container317() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container318() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container319() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container320() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container321() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container322() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container323() {
  return <div className="absolute left-[80.91px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container324() {
  return <div className="absolute left-[94.39px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container325() {
  return <div className="absolute left-[107.88px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container326() {
  return <div className="absolute left-[121.36px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container327() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container328() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container329() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container330() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container331() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container332() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[67.42px]" data-name="Container" />;
}

function Container333() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container334() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container335() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container336() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container337() {
  return <div className="absolute left-[53.94px] rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container338() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container339() {
  return <div className="absolute bg-[#f47e25] left-[80.91px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container340() {
  return <div className="absolute bg-[#f47e25] left-[94.39px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container341() {
  return <div className="absolute bg-[#f47e25] left-[107.88px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container342() {
  return <div className="absolute bg-[#f47e25] left-[121.36px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container343() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container344() {
  return <div className="absolute left-[148.33px] rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container345() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container346() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container347() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container348() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[80.91px]" data-name="Container" />;
}

function Container349() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container350() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container351() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container352() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container353() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container354() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container355() {
  return <div className="absolute bg-[#f47e25] left-[80.91px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container356() {
  return <div className="absolute bg-[#f47e25] left-[94.39px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container357() {
  return <div className="absolute bg-[#f47e25] left-[107.88px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container358() {
  return <div className="absolute bg-[#f47e25] left-[121.36px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container359() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container360() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container361() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container362() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container363() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container364() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[94.39px]" data-name="Container" />;
}

function Container365() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container366() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container367() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container368() {
  return <div className="absolute bg-[#f47e25] left-[40.45px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container369() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container370() {
  return <div className="absolute left-[67.42px] rounded-[1px] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container371() {
  return <div className="absolute bg-[#f47e25] left-[80.91px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container372() {
  return <div className="absolute bg-[#f47e25] left-[94.39px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container373() {
  return <div className="absolute bg-[#f47e25] left-[107.88px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container374() {
  return <div className="absolute bg-[#f47e25] left-[121.36px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container375() {
  return <div className="absolute left-[134.85px] rounded-[1px] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container376() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container377() {
  return <div className="absolute bg-[#f47e25] left-[161.82px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container378() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container379() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container380() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[107.88px]" data-name="Container" />;
}

function Container381() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container382() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container383() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container384() {
  return <div className="absolute bg-[#f47e25] left-[40.45px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container385() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container386() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container387() {
  return <div className="absolute bg-[#f47e25] left-[80.91px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container388() {
  return <div className="absolute bg-[#f47e25] left-[94.39px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container389() {
  return <div className="absolute bg-[#f47e25] left-[107.88px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container390() {
  return <div className="absolute bg-[#f47e25] left-[121.36px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container391() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container392() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container393() {
  return <div className="absolute bg-[#f47e25] left-[161.82px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container394() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container395() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container396() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[121.36px]" data-name="Container" />;
}

function Container397() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container398() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container399() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container400() {
  return <div className="absolute bg-[#f47e25] left-[40.45px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container401() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container402() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container403() {
  return <div className="absolute bg-[#f47e25] left-[80.91px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container404() {
  return <div className="absolute bg-[#f47e25] left-[94.39px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container405() {
  return <div className="absolute bg-[#f47e25] left-[107.88px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container406() {
  return <div className="absolute bg-[#f47e25] left-[121.36px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container407() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container408() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container409() {
  return <div className="absolute bg-[#f47e25] left-[161.82px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container410() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container411() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container412() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[134.85px]" data-name="Container" />;
}

function Container413() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container414() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container415() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container416() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container417() {
  return <div className="absolute bg-[#f47e25] left-[53.94px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container418() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container419() {
  return <div className="absolute bg-[#f47e25] left-[80.91px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container420() {
  return <div className="absolute bg-[#f47e25] left-[94.39px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container421() {
  return <div className="absolute bg-[#f47e25] left-[107.88px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container422() {
  return <div className="absolute bg-[#f47e25] left-[121.36px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container423() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container424() {
  return <div className="absolute bg-[#f47e25] left-[148.33px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container425() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container426() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container427() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container428() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[148.33px]" data-name="Container" />;
}

function Container429() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container430() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container431() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container432() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container433() {
  return <div className="absolute left-[53.94px] rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container434() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container435() {
  return <div className="absolute bg-[#f47e25] left-[80.91px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container436() {
  return <div className="absolute bg-[#f47e25] left-[94.39px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container437() {
  return <div className="absolute bg-[#f47e25] left-[107.88px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container438() {
  return <div className="absolute bg-[#f47e25] left-[121.36px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container439() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container440() {
  return <div className="absolute left-[148.33px] rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container441() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container442() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container443() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container444() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[161.82px]" data-name="Container" />;
}

function Container445() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container446() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container447() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container448() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container449() {
  return <div className="absolute left-[53.94px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container450() {
  return <div className="absolute bg-[#f47e25] left-[67.42px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container451() {
  return <div className="absolute left-[80.91px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container452() {
  return <div className="absolute left-[94.39px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container453() {
  return <div className="absolute left-[107.88px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container454() {
  return <div className="absolute left-[121.36px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container455() {
  return <div className="absolute bg-[#f47e25] left-[134.85px] rounded-[1px] shadow-[0px_0px_8px_0px_rgba(244,126,37,0.6)] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container456() {
  return <div className="absolute left-[148.33px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container457() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container458() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container459() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container460() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[175.3px]" data-name="Container" />;
}

function Container461() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container462() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container463() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container464() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container465() {
  return <div className="absolute left-[53.94px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container466() {
  return <div className="absolute left-[67.42px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container467() {
  return <div className="absolute left-[80.91px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container468() {
  return <div className="absolute left-[94.39px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container469() {
  return <div className="absolute left-[107.88px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container470() {
  return <div className="absolute left-[121.36px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container471() {
  return <div className="absolute left-[134.85px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container472() {
  return <div className="absolute left-[148.33px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container473() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container474() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container475() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container476() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[188.79px]" data-name="Container" />;
}

function Container477() {
  return <div className="absolute left-0 rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container478() {
  return <div className="absolute left-[13.48px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container479() {
  return <div className="absolute left-[26.97px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container480() {
  return <div className="absolute left-[40.45px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container481() {
  return <div className="absolute left-[53.94px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container482() {
  return <div className="absolute left-[67.42px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container483() {
  return <div className="absolute left-[80.91px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container484() {
  return <div className="absolute left-[94.39px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container485() {
  return <div className="absolute left-[107.88px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container486() {
  return <div className="absolute left-[121.36px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container487() {
  return <div className="absolute left-[134.85px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container488() {
  return <div className="absolute left-[148.33px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container489() {
  return <div className="absolute left-[161.82px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container490() {
  return <div className="absolute left-[175.3px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container491() {
  return <div className="absolute left-[188.79px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container492() {
  return <div className="absolute left-[202.27px] rounded-[1px] size-[11.993px] top-[202.27px]" data-name="Container" />;
}

function Container236() {
  return (
    <div className="absolute left-[42.24px] size-[214.263px] top-[50.23px]" data-name="Container">
      <Container237 />
      <Container238 />
      <Container239 />
      <Container240 />
      <Container241 />
      <Container242 />
      <Container243 />
      <Container244 />
      <Container245 />
      <Container246 />
      <Container247 />
      <Container248 />
      <Container249 />
      <Container250 />
      <Container251 />
      <Container252 />
      <Container253 />
      <Container254 />
      <Container255 />
      <Container256 />
      <Container257 />
      <Container258 />
      <Container259 />
      <Container260 />
      <Container261 />
      <Container262 />
      <Container263 />
      <Container264 />
      <Container265 />
      <Container266 />
      <Container267 />
      <Container268 />
      <Container269 />
      <Container270 />
      <Container271 />
      <Container272 />
      <Container273 />
      <Container274 />
      <Container275 />
      <Container276 />
      <Container277 />
      <Container278 />
      <Container279 />
      <Container280 />
      <Container281 />
      <Container282 />
      <Container283 />
      <Container284 />
      <Container285 />
      <Container286 />
      <Container287 />
      <Container288 />
      <Container289 />
      <Container290 />
      <Container291 />
      <Container292 />
      <Container293 />
      <Container294 />
      <Container295 />
      <Container296 />
      <Container297 />
      <Container298 />
      <Container299 />
      <Container300 />
      <Container301 />
      <Container302 />
      <Container303 />
      <Container304 />
      <Container305 />
      <Container306 />
      <Container307 />
      <Container308 />
      <Container309 />
      <Container310 />
      <Container311 />
      <Container312 />
      <Container313 />
      <Container314 />
      <Container315 />
      <Container316 />
      <Container317 />
      <Container318 />
      <Container319 />
      <Container320 />
      <Container321 />
      <Container322 />
      <Container323 />
      <Container324 />
      <Container325 />
      <Container326 />
      <Container327 />
      <Container328 />
      <Container329 />
      <Container330 />
      <Container331 />
      <Container332 />
      <Container333 />
      <Container334 />
      <Container335 />
      <Container336 />
      <Container337 />
      <Container338 />
      <Container339 />
      <Container340 />
      <Container341 />
      <Container342 />
      <Container343 />
      <Container344 />
      <Container345 />
      <Container346 />
      <Container347 />
      <Container348 />
      <Container349 />
      <Container350 />
      <Container351 />
      <Container352 />
      <Container353 />
      <Container354 />
      <Container355 />
      <Container356 />
      <Container357 />
      <Container358 />
      <Container359 />
      <Container360 />
      <Container361 />
      <Container362 />
      <Container363 />
      <Container364 />
      <Container365 />
      <Container366 />
      <Container367 />
      <Container368 />
      <Container369 />
      <Container370 />
      <Container371 />
      <Container372 />
      <Container373 />
      <Container374 />
      <Container375 />
      <Container376 />
      <Container377 />
      <Container378 />
      <Container379 />
      <Container380 />
      <Container381 />
      <Container382 />
      <Container383 />
      <Container384 />
      <Container385 />
      <Container386 />
      <Container387 />
      <Container388 />
      <Container389 />
      <Container390 />
      <Container391 />
      <Container392 />
      <Container393 />
      <Container394 />
      <Container395 />
      <Container396 />
      <Container397 />
      <Container398 />
      <Container399 />
      <Container400 />
      <Container401 />
      <Container402 />
      <Container403 />
      <Container404 />
      <Container405 />
      <Container406 />
      <Container407 />
      <Container408 />
      <Container409 />
      <Container410 />
      <Container411 />
      <Container412 />
      <Container413 />
      <Container414 />
      <Container415 />
      <Container416 />
      <Container417 />
      <Container418 />
      <Container419 />
      <Container420 />
      <Container421 />
      <Container422 />
      <Container423 />
      <Container424 />
      <Container425 />
      <Container426 />
      <Container427 />
      <Container428 />
      <Container429 />
      <Container430 />
      <Container431 />
      <Container432 />
      <Container433 />
      <Container434 />
      <Container435 />
      <Container436 />
      <Container437 />
      <Container438 />
      <Container439 />
      <Container440 />
      <Container441 />
      <Container442 />
      <Container443 />
      <Container444 />
      <Container445 />
      <Container446 />
      <Container447 />
      <Container448 />
      <Container449 />
      <Container450 />
      <Container451 />
      <Container452 />
      <Container453 />
      <Container454 />
      <Container455 />
      <Container456 />
      <Container457 />
      <Container458 />
      <Container459 />
      <Container460 />
      <Container461 />
      <Container462 />
      <Container463 />
      <Container464 />
      <Container465 />
      <Container466 />
      <Container467 />
      <Container468 />
      <Container469 />
      <Container470 />
      <Container471 />
      <Container472 />
      <Container473 />
      <Container474 />
      <Container475 />
      <Container476 />
      <Container477 />
      <Container478 />
      <Container479 />
      <Container480 />
      <Container481 />
      <Container482 />
      <Container483 />
      <Container484 />
      <Container485 />
      <Container486 />
      <Container487 />
      <Container488 />
      <Container489 />
      <Container490 />
      <Container491 />
      <Container492 />
    </div>
  );
}

function PixelPet() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.2)] border-[0.624px] border-[rgba(255,255,255,0.1)] border-solid left-[234px] overflow-clip rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.5)] size-[299.998px] top-[421.18px]" data-name="PixelPet">
      <Container235 />
      <Container236 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[353.469px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[177px] not-italic text-[#a1a1a1] text-[14px] text-center top-[0.25px] tracking-[-0.1504px] translate-x-[-50%]">© 2024 Product Designer Portfolio. All rights reserved.</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[44.627px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[22px] not-italic text-[#a1a1a1] text-[14px] text-center top-[0.25px] tracking-[-0.1504px] translate-x-[-50%]">Twitter</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[55.089px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[28px] not-italic text-[#a1a1a1] text-[14px] text-center top-[0.25px] tracking-[-0.1504px] translate-x-[-50%]">Dribbble</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[64.391px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[32.5px] not-italic text-[#a1a1a1] text-[14px] text-center top-[0.25px] tracking-[-0.1504px] translate-x-[-50%]">Instagram</p>
      </div>
    </div>
  );
}

function Container494() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[212.099px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[23.996px] items-start relative size-full">
        <Link />
        <Link1 />
        <Link2 />
      </div>
    </div>
  );
}

function Container493() {
  return (
    <div className="absolute content-stretch flex h-[52.613px] items-center justify-between left-0 pb-0 pt-[0.624px] px-0 top-[817.16px] w-[767.994px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-solid border-t-[0.624px] inset-0 pointer-events-none" />
      <Paragraph4 />
      <Container494 />
    </div>
  );
}

function Container231() {
  return (
    <div className="h-[869.768px] relative shrink-0 w-full" data-name="Container">
      <Heading1 />
      <Paragraph3 />
      <Container232 />
      <PixelPet />
      <Container493 />
    </div>
  );
}

function Contact() {
  return (
    <div className="absolute h-[1062.376px] left-0 top-[4377.92px] w-[1236.809px]" data-name="Contact">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-0 pt-[96.616px] px-[234.408px] relative rounded-[inherit] size-full">
        <Container231 />
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.03)] border-solid border-t-[0.624px] inset-0 pointer-events-none" />
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute h-[39.996px] left-0 top-0 w-[1151.991px]" data-name="Heading 2">
      <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[40px] left-[575.75px] not-italic text-[#f5f5f5] text-[36px] text-center top-[0.75px] tracking-[-0.5309px] translate-x-[-50%]">{`Expertise & Toolkit`}</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[27.993px] left-[239.99px] top-[51.99px] w-[671.992px]" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[28px] left-[335.58px] not-italic text-[#a1a1a1] text-[18px] text-center top-[0.12px] tracking-[-0.4395px] translate-x-[-50%]">A comprehensive toolkit refined over years of practice.</p>
    </div>
  );
}

function Container495() {
  return <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] h-[0.995px] left-[528px] opacity-60 to-[rgba(0,0,0,0)] top-[103.98px] via-1/2 via-[#f47e25] w-[95.992px]" data-name="Container" />;
}

function SectionHeading() {
  return (
    <div className="h-[104.972px] relative shrink-0 w-full" data-name="SectionHeading">
      <Heading2 />
      <Paragraph5 />
      <Container495 />
    </div>
  );
}

function NoiseTexture8() {
  return (
    <div className="absolute h-[172.308px] left-0 opacity-3 top-0 w-[562.75px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[87.05%] left-0 max-w-none top-0 w-[26.65%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container497() {
  return <div className="absolute h-[172.308px] left-0 rounded-[32px] top-0 w-[562.75px]" data-name="Container" style={{ backgroundImage: "linear-gradient(162.976deg, rgba(255, 255, 255, 0.02) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.4) 100%)" }} />;
}

function Icon5() {
  return (
    <div className="h-[15.991px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-1/2 left-[8.35%] right-[8.26%] top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-10%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 7.99574">
            <path d={svgPaths.p29782a00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[29.17%] left-[8.33%] right-[8.33%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-20.01%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.658 4.66263">
            <path d={svgPaths.p29f3df00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[70.83%_8.33%_8.34%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-20.01%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.658 4.66263">
            <path d={svgPaths.p29f3df00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container499() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[10px] shrink-0 size-[33.229px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.624px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.624px] pt-[8.619px] px-[8.619px] relative size-full">
        <Icon5 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.4)]" />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[27.993px] relative shrink-0 w-[132.39px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[28px] left-0 not-italic text-[#f5f5f5] text-[18px] top-[0.12px] tracking-[-0.4395px]">Product Design</p>
      </div>
    </div>
  );
}

function Skills1() {
  return (
    <div className="content-stretch flex gap-[11.993px] h-[49.844px] items-center pb-[0.624px] pt-0 px-0 relative shrink-0 w-full" data-name="Skills">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-b-[0.624px] border-solid inset-0 pointer-events-none" />
      <Container499 />
      <Heading3 />
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-0 rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[117.862px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Design Systems</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text12() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[125.86px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[93.057px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Prototyping</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text13() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[226.91px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[96.226px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Wireframing</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text14() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[331.13px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[88.669px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">User Flows</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text15() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-0 rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-[33.24px] w-[166.848px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Information Architecture</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Skills2() {
  return (
    <div className="h-[58.482px] relative shrink-0 w-full" data-name="Skills">
      <Text11 />
      <Text12 />
      <Text13 />
      <Text14 />
      <Text15 />
    </div>
  );
}

function Container498() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.991px] h-[124.317px] items-start left-[24px] top-[24px] w-[514.759px]" data-name="Container">
      <Skills1 />
      <Skills2 />
    </div>
  );
}

function MetalCard() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.6)] border-[0.624px] border-[rgba(255,255,255,0.08)] border-solid h-[173.556px] left-0 rounded-[32px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.8)] top-0 w-[563.998px]" data-name="MetalCard">
      <NoiseTexture8 />
      <Container497 />
      <Container498 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]" />
    </div>
  );
}

function NoiseTexture9() {
  return (
    <div className="absolute h-[172.308px] left-0 opacity-3 top-0 w-[562.75px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[87.05%] left-0 max-w-none top-0 w-[26.65%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container500() {
  return <div className="absolute h-[172.308px] left-0 rounded-[32px] top-0 w-[562.75px]" data-name="Container" style={{ backgroundImage: "linear-gradient(162.976deg, rgba(255, 255, 255, 0.02) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.4) 100%)" }} />;
}

function Icon6() {
  return (
    <div className="h-[15.991px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[69.42%_12.5%_12.5%_69.42%]" data-name="Vector">
        <div className="absolute inset-[-23.04%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.22417 4.22417">
            <path d={svgPaths.p2010e500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9929 11.9929">
            <path d={svgPaths.p15570100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container502() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[10px] shrink-0 size-[33.229px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.624px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.624px] pt-[8.619px] px-[8.619px] relative size-full">
        <Icon6 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.4)]" />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[27.993px] relative shrink-0 w-[110.335px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[28px] left-0 not-italic text-[#f5f5f5] text-[18px] top-[0.12px] tracking-[-0.4395px]">UX Research</p>
      </div>
    </div>
  );
}

function Skills3() {
  return (
    <div className="content-stretch flex gap-[11.993px] h-[49.844px] items-center pb-[0.624px] pt-0 px-0 relative shrink-0 w-full" data-name="Skills">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-b-[0.624px] border-solid inset-0 pointer-events-none" />
      <Container502 />
      <Heading4 />
    </div>
  );
}

function Text16() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-0 rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[115.171px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">User Interviews</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[123.17px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[121.197px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Usability Testing</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text18() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[252.36px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[151.676px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Persona Development</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text19() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-0 rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-[33.24px] w-[125.282px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Journey Mapping</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text20() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[133.28px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-[33.24px] w-[90.922px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">A/B Testing</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Skills4() {
  return (
    <div className="h-[58.482px] relative shrink-0 w-full" data-name="Skills">
      <Text16 />
      <Text17 />
      <Text18 />
      <Text19 />
      <Text20 />
    </div>
  );
}

function Container501() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.991px] h-[124.317px] items-start left-[24px] top-[24px] w-[514.759px]" data-name="Container">
      <Skills3 />
      <Skills4 />
    </div>
  );
}

function MetalCard1() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.6)] border-[0.624px] border-[rgba(255,255,255,0.08)] border-solid h-[173.556px] left-[587.99px] rounded-[32px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.8)] top-0 w-[563.998px]" data-name="MetalCard">
      <NoiseTexture9 />
      <Container500 />
      <Container501 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]" />
    </div>
  );
}

function NoiseTexture10() {
  return (
    <div className="absolute h-[172.308px] left-0 opacity-3 top-0 w-[562.75px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[87.05%] left-0 max-w-none top-0 w-[26.65%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container503() {
  return <div className="absolute h-[172.308px] left-0 rounded-[32px] top-0 w-[562.75px]" data-name="Container" style={{ backgroundImage: "linear-gradient(162.976deg, rgba(255, 255, 255, 0.02) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.4) 100%)" }} />;
}

function Icon7() {
  return (
    <div className="h-[15.991px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.658 14.658">
            <path d={svgPaths.p254a8f00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[70.83%] left-[54.17%] right-[41.67%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.99882 1.99882">
            <path d={svgPaths.p2a4f4380} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[54.17%] left-[70.83%] right-1/4 top-[41.67%]" data-name="Vector">
        <div className="absolute inset-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.99882 1.99882">
            <path d={svgPaths.p2a4f4380} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[45.83%] left-1/4 right-[70.83%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.99882 1.99882">
            <path d={svgPaths.p2a4f4380} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_62.5%_66.67%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.99882 1.99882">
            <path d={svgPaths.p2a4f4380} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container505() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[10px] shrink-0 size-[33.229px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.624px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.624px] pt-[8.619px] px-[8.619px] relative size-full">
        <Icon7 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.4)]" />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[27.993px] relative shrink-0 w-[82.244px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[28px] left-0 not-italic text-[#f5f5f5] text-[18px] top-[0.12px] tracking-[-0.4395px]">UI Design</p>
      </div>
    </div>
  );
}

function Skills5() {
  return (
    <div className="content-stretch flex gap-[11.993px] h-[49.844px] items-center pb-[0.624px] pt-0 px-0 relative shrink-0 w-full" data-name="Skills">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-b-[0.624px] border-solid inset-0 pointer-events-none" />
      <Container505 />
      <Heading5 />
    </div>
  );
}

function Text21() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-0 rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[103.509px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Visual Design</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text22() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[111.5px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[131.064px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Interaction Design</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text23() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[250.56px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[108.394px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Motion Design</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text24() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[366.95px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[93.925px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Typography</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text25() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-0 rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-[33.24px] w-[147.639px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Accessibility (WCAG)</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Skills6() {
  return (
    <div className="h-[58.482px] relative shrink-0 w-full" data-name="Skills">
      <Text21 />
      <Text22 />
      <Text23 />
      <Text24 />
      <Text25 />
    </div>
  );
}

function Container504() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.991px] h-[124.317px] items-start left-[24px] top-[24px] w-[514.759px]" data-name="Container">
      <Skills5 />
      <Skills6 />
    </div>
  );
}

function MetalCard2() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.6)] border-[0.624px] border-[rgba(255,255,255,0.08)] border-solid h-[173.556px] left-0 rounded-[32px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.8)] top-[197.55px] w-[563.998px]" data-name="MetalCard">
      <NoiseTexture10 />
      <Container503 />
      <Container504 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]" />
    </div>
  );
}

function NoiseTexture11() {
  return (
    <div className="absolute h-[172.308px] left-0 opacity-3 top-0 w-[562.75px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[87.05%] left-0 max-w-none top-0 w-[26.65%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container506() {
  return <div className="absolute h-[172.308px] left-0 rounded-[32px] top-0 w-[562.75px]" data-name="Container" style={{ backgroundImage: "linear-gradient(162.976deg, rgba(255, 255, 255, 0.02) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.4) 100%)" }} />;
}

function Icon8() {
  return (
    <div className="h-[15.991px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-1/4 left-[66.67%] right-[8.33%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%_-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33018 9.32781">
            <path d={svgPaths.p21996780} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/4 left-[8.33%] right-[66.67%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%_-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33018 9.32781">
            <path d={svgPaths.p3412a100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container508() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[10px] shrink-0 size-[33.229px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.624px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.624px] pt-[8.619px] px-[8.619px] relative size-full">
        <Icon8 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.4)]" />
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[27.993px] relative shrink-0 w-[107.858px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[28px] left-0 not-italic text-[#f5f5f5] text-[18px] top-[0.12px] tracking-[-0.4395px]">{`Tools & Tech`}</p>
      </div>
    </div>
  );
}

function Skills7() {
  return (
    <div className="content-stretch flex gap-[11.993px] h-[49.844px] items-center pb-[0.624px] pt-0 px-0 relative shrink-0 w-full" data-name="Skills">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-b-[0.624px] border-solid inset-0 pointer-events-none" />
      <Container508 />
      <Heading6 />
    </div>
  );
}

function Text26() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-0 rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[60.247px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Figma</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text27() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[68.24px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[58.287px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">React</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text28() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[134.53px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[99.834px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Tailwind CSS</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text29() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[242.35px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[75.702px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Principle</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text30() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[326.05px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[63.523px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Notion</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Text31() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid h-[25.244px] left-[397.57px] rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.8)] top-0 w-[60.988px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[11.99px] not-italic text-[#d4d4d4] text-[12px] top-[4.62px]">Linear</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.03)]" />
    </div>
  );
}

function Skills8() {
  return (
    <div className="h-[25.244px] relative shrink-0 w-full" data-name="Skills">
      <Text26 />
      <Text27 />
      <Text28 />
      <Text29 />
      <Text30 />
      <Text31 />
    </div>
  );
}

function Container507() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.991px] h-[124.317px] items-start left-[24px] top-[24px] w-[514.759px]" data-name="Container">
      <Skills7 />
      <Skills8 />
    </div>
  );
}

function MetalCard3() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.6)] border-[0.624px] border-[rgba(255,255,255,0.08)] border-solid h-[173.556px] left-[587.99px] rounded-[32px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.8)] top-[197.55px] w-[563.998px]" data-name="MetalCard">
      <NoiseTexture11 />
      <Container506 />
      <Container507 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]" />
    </div>
  );
}

function Container496() {
  return (
    <div className="h-[371.107px] relative shrink-0 w-full" data-name="Container">
      <MetalCard />
      <MetalCard1 />
      <MetalCard2 />
      <MetalCard3 />
    </div>
  );
}

function Skills() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[47.991px] h-[524.07px] items-start left-[42.4px] top-[1756.38px] w-[1151.991px]" data-name="Skills">
      <SectionHeading />
      <Container496 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="absolute h-[39.996px] left-0 top-0 w-[1151.991px]" data-name="Heading 2">
      <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[40px] left-[576.02px] not-italic text-[#f5f5f5] text-[36px] text-center top-[0.75px] tracking-[-0.5309px] translate-x-[-50%]">Selected Work</p>
    </div>
  );
}

function Container509() {
  return <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] h-[0.995px] left-[528px] opacity-60 to-[rgba(0,0,0,0)] top-[63.99px] via-1/2 via-[#f47e25] w-[95.992px]" data-name="Container" />;
}

function SectionHeading1() {
  return (
    <div className="h-[64.986px] relative shrink-0 w-full" data-name="SectionHeading">
      <Heading7 />
      <Container509 />
    </div>
  );
}

function NoiseTexture12() {
  return (
    <div className="absolute h-[623.436px] left-0 opacity-3 top-0 w-[554.745px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[24.06%] left-0 max-w-none top-0 w-[27.04%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function ImageNovaFinancial() {
  return (
    <div className="absolute h-[319.372px] left-0 top-0 w-[554.745px]" data-name="Image (Nova Financial)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageNovaFinancial} />
    </div>
  );
}

function Container512() {
  return <div className="absolute bg-[rgba(23,23,23,0.2)] h-[319.372px] left-0 top-0 w-[554.745px]" data-name="Container" />;
}

function Text32() {
  return (
    <div className="absolute bg-[rgba(23,23,23,0.9)] border-[0.624px] border-[rgba(255,255,255,0.1)] border-solid h-[27.593px] left-[24px] rounded-[20938700px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[23.62px] w-[83.326px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-[11.99px] not-italic text-[12px] text-white top-[6px] tracking-[0.6px] uppercase">Fintech</p>
    </div>
  );
}

function FeaturedProject1() {
  return (
    <div className="absolute bg-[#171717] border-[rgba(255,255,255,0.05)] border-b-[0.624px] border-solid h-[319.996px] left-0 overflow-clip top-0 w-[554.745px]" data-name="FeaturedProject">
      <ImageNovaFinancial />
      <Container512 />
      <Text32 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[15.991px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9905 15.9905">
        <g clipPath="url(#clip0_1_868)" id="Icon">
          <path d={svgPaths.pbb0a600} id="Vector" stroke="var(--stroke-0, #A1A1A1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
        </g>
        <defs>
          <clipPath id="clip0_1_868">
            <rect fill="white" height="15.9905" width="15.9905" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text33() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[94.763px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#a1a1a1] text-[14px] top-[0.25px] tracking-[-0.1504px]">Lead Designer</p>
      </div>
    </div>
  );
}

function Container513() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[474.753px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.995px] items-center relative size-full">
        <Icon9 />
        <Text33 />
      </div>
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[37.5px] relative shrink-0 w-[474.753px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[37.5px] left-0 not-italic text-[30px] text-white top-[0.25px] tracking-[0.3955px]">Nova Financial</p>
      </div>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[474.753px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-4hzbpn font-['Inter:Light',sans-serif] font-light leading-[26px] left-0 not-italic text-[#a1a1a1] text-[16px] top-[-0.88px] tracking-[-0.3125px] w-[464px]">Redesigning the investment experience for 50k+ daily users. We simplified complex data visualization and reduced time-to-action by 40%.</p>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-[132.85px] size-[15.991px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9905 15.9905">
        <g id="Icon">
          <path d="M3.33136 7.99527H12.6592" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          <path d={svgPaths.p1bbabb40} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
        </g>
      </svg>
    </div>
  );
}

function Container514() {
  return (
    <div className="h-[23.996px] relative shrink-0 w-[474.753px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[16px] text-white top-[-0.5px] tracking-[-0.3125px]">View Case Study</p>
        <Icon10 />
      </div>
    </div>
  );
}

function FeaturedProject2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.991px] h-[303.44px] items-start left-0 pl-[39.996px] pr-0 py-[39.996px] top-[320px] w-[554.745px]" data-name="FeaturedProject">
      <Container513 />
      <Heading8 />
      <Paragraph6 />
      <Container514 />
    </div>
  );
}

function Container511() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.6)] border-[0.624px] border-[rgba(255,255,255,0.08)] border-solid h-[624.684px] left-0 rounded-[32px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.8)] top-0 w-[555.993px]" data-name="Container">
      <NoiseTexture12 />
      <FeaturedProject1 />
      <FeaturedProject2 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]" />
    </div>
  );
}

function NoiseTexture13() {
  return (
    <div className="absolute h-[623.436px] left-0 opacity-3 top-0 w-[554.755px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[24.06%] left-0 max-w-none top-0 w-[27.04%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function ImageZenithOs() {
  return (
    <div className="absolute h-[319.372px] left-0 top-0 w-[554.755px]" data-name="Image (Zenith OS)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageZenithOs} />
    </div>
  );
}

function Container516() {
  return <div className="absolute bg-[rgba(23,23,23,0.2)] h-[319.372px] left-0 top-0 w-[554.755px]" data-name="Container" />;
}

function Text34() {
  return (
    <div className="absolute bg-[rgba(23,23,23,0.9)] border-[0.624px] border-[rgba(255,255,255,0.1)] border-solid h-[27.593px] left-[24px] rounded-[20938700px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[23.62px] w-[61.427px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-[11.99px] not-italic text-[12px] text-white top-[6px] tracking-[0.6px] uppercase">SaaS</p>
    </div>
  );
}

function FeaturedProject3() {
  return (
    <div className="absolute bg-[#171717] border-[rgba(255,255,255,0.05)] border-b-[0.624px] border-solid h-[319.996px] left-0 overflow-clip top-0 w-[554.755px]" data-name="FeaturedProject">
      <ImageZenithOs />
      <Container516 />
      <Text34 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[15.991px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9905 15.9905">
        <g clipPath="url(#clip0_1_841)" id="Icon">
          <path d={svgPaths.p5ce9d80} id="Vector" stroke="var(--stroke-0, #A1A1A1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
        </g>
        <defs>
          <clipPath id="clip0_1_841">
            <rect fill="white" height="15.9905" width="15.9905" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text35() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[105.928px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#a1a1a1] text-[14px] top-[0.25px] tracking-[-0.1504px]">Design Systems</p>
      </div>
    </div>
  );
}

function Container517() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[474.763px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.995px] items-center relative size-full">
        <Icon11 />
        <Text35 />
      </div>
    </div>
  );
}

function Heading9() {
  return (
    <div className="h-[37.5px] relative shrink-0 w-[474.763px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[37.5px] left-0 not-italic text-[30px] text-white top-[0.25px] tracking-[0.3955px]">Zenith OS</p>
      </div>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[474.763px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-4hzbpn font-['Inter:Light',sans-serif] font-light leading-[26px] left-0 not-italic text-[#a1a1a1] text-[16px] top-[-0.88px] tracking-[-0.3125px] w-[456px]">A comprehensive design system for global logistics. Scaled to 4 product teams and improved development velocity by roughly 60%.</p>
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-[132.85px] size-[15.991px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9905 15.9905">
        <g id="Icon">
          <path d="M3.33136 7.99527H12.6592" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          <path d={svgPaths.p1bbabb40} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
        </g>
      </svg>
    </div>
  );
}

function Container518() {
  return (
    <div className="h-[23.996px] relative shrink-0 w-[474.763px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[16px] text-white top-[-0.5px] tracking-[-0.3125px]">View Case Study</p>
        <Icon12 />
      </div>
    </div>
  );
}

function FeaturedProject4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.991px] h-[303.44px] items-start left-0 pl-[39.996px] pr-0 py-[39.996px] top-[320px] w-[554.755px]" data-name="FeaturedProject">
      <Container517 />
      <Heading9 />
      <Paragraph7 />
      <Container518 />
    </div>
  );
}

function Container515() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.6)] border-[0.624px] border-[rgba(255,255,255,0.08)] border-solid h-[624.684px] left-[595.99px] rounded-[32px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.8)] top-0 w-[556.003px]" data-name="Container">
      <NoiseTexture13 />
      <FeaturedProject3 />
      <FeaturedProject4 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]" />
    </div>
  );
}

function Container510() {
  return (
    <div className="h-[624.684px] relative shrink-0 w-full" data-name="Container">
      <Container511 />
      <Container515 />
    </div>
  );
}

function FeaturedProject() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[47.991px] h-[737.661px] items-start left-[42.4px] top-[2472.44px] w-[1151.991px]" data-name="FeaturedProject">
      <SectionHeading1 />
      <Container510 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="h-[27.993px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[28px] left-[8px] not-italic text-[#a1a1a1] text-[20px] top-[-0.13px] tracking-[1.5508px] uppercase">More Selected Work</p>
    </div>
  );
}

function Container519() {
  return <div className="h-[414.691px] shrink-0 w-full" data-name="Container" />;
}

function ProjectList() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[31.991px] h-[474.675px] items-start left-[42.4px] top-[3354.08px] w-[1151.991px]" data-name="ProjectList">
      <Heading10 />
      <Container519 />
    </div>
  );
}

function NoiseTexture14() {
  return (
    <div className="absolute h-[307.935px] left-0 opacity-3 top-0 w-[894.748px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[48.71%] left-0 max-w-none top-0 w-[16.76%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container520() {
  return <div className="absolute h-[307.935px] left-0 rounded-[32px] top-0 w-[894.748px]" data-name="Container" style={{ backgroundImage: "linear-gradient(161.009deg, rgba(255, 255, 255, 0.02) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.4) 100%)" }} />;
}

function ResumeSection() {
  return (
    <div className="absolute content-stretch flex h-[35.998px] items-start left-0 top-0 w-[511.999px]" data-name="ResumeSection">
      <p className="css-4hzbpn flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[36px] min-h-px min-w-px not-italic relative text-[30px] text-center text-white tracking-[0.3955px]">Want to see the full picture?</p>
    </div>
  );
}

function ResumeSection1() {
  return (
    <div className="absolute h-[47.991px] left-0 top-[51.99px] w-[511.999px]" data-name="ResumeSection">
      <p className="absolute css-4hzbpn font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[256.14px] not-italic text-[#a1a1a1] text-[16px] text-center top-[-0.5px] tracking-[-0.3125px] translate-x-[-50%] w-[462px]">My resume details my full work history, education, and technical proficiency in product development.</p>
    </div>
  );
}

function NoiseTexture15() {
  return (
    <div className="absolute h-[47.981px] left-0 opacity-8 top-0 w-[215.414px]" data-name="NoiseTexture">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[312.62%] left-0 max-w-none top-0 w-[69.63%]" src={imgNoiseTexture} />
      </div>
    </div>
  );
}

function Container522() {
  return <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0.1)] h-[47.981px] left-0 to-[rgba(0,0,0,0)] top-0 w-[215.414px]" data-name="Container" />;
}

function Icon13() {
  return (
    <div className="absolute left-[151.43px] size-[15.991px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9905 15.9905">
        <g clipPath="url(#clip0_1_852)" id="Icon">
          <path d={svgPaths.p2d28d400} id="Vector" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          <path d={svgPaths.p2a8be680} id="Vector_2" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          <path d="M6.66272 5.99645H5.33018" id="Vector_3" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          <path d="M10.6604 8.66154H5.33018" id="Vector_4" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
          <path d="M10.6604 11.3266H5.33018" id="Vector_5" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33254" />
        </g>
        <defs>
          <clipPath id="clip0_1_852">
            <rect fill="white" height="15.9905" width="15.9905" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text36() {
  return (
    <div className="absolute h-[23.996px] left-[24px] top-[11.99px] w-[167.423px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[72px] not-italic text-[#171717] text-[16px] text-center top-[-0.5px] tracking-[0.0875px] translate-x-[-50%]">Download Resume</p>
      <Icon13 />
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bg-[#e5e5e5] h-[47.981px] left-[148.29px] overflow-clip rounded-[20938700px] shadow-[4px_4px_10px_0px_rgba(0,0,0,0.15)] top-[131.97px] w-[215.414px]" data-name="Button">
      <NoiseTexture15 />
      <Container522 />
      <Text36 />
    </div>
  );
}

function Container521() {
  return (
    <div className="absolute h-[179.952px] left-[191.37px] top-[63.99px] w-[511.999px]" data-name="Container">
      <ResumeSection />
      <ResumeSection1 />
      <Button4 />
    </div>
  );
}

function MetalCard4() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.6)] border-[0.624px] border-[rgba(255,255,255,0.08)] border-solid h-[309.183px] left-[170.41px] rounded-[32px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.8)] top-[3972.74px] w-[895.996px]" data-name="MetalCard">
      <NoiseTexture14 />
      <Container520 />
      <Container521 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]" />
    </div>
  );
}

function App() {
  return (
    <div className="absolute bg-[#050505] h-[5440.292px] left-0 overflow-clip top-0 w-[1236.809px]" data-name="App">
      <Hero />
      <Introduction />
      <Contact />
      <Skills />
      <FeaturedProject />
      <ProjectList />
      <MetalCard4 />
    </div>
  );
}

function App1() {
  return (
    <div className="absolute h-[859.901px] left-0 opacity-4 top-0 w-[1236.809px]" data-name="App">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[17.44%] left-0 max-w-none top-0 w-[12.13%]" src={imgApp} />
      </div>
    </div>
  );
}

function Container523() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[859.901px] left-0 top-0 w-[1236.809px]" data-name="Container">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_120px_0px_rgba(0,0,0,0.9)]" />
    </div>
  );
}

function Container524() {
  return <div className="absolute bg-[rgba(30,144,255,0.1)] blur-[120px] h-[429.95px] left-[-123.67px] rounded-[20938700px] top-[-171.98px] w-[618.405px]" data-name="Container" />;
}

function Container525() {
  return <div className="absolute bg-[rgba(255,69,0,0.1)] blur-[120px] h-[429.95px] left-[742.08px] rounded-[20938700px] top-[601.93px] w-[618.405px]" data-name="Container" />;
}

function App2() {
  return (
    <div className="absolute h-[859.901px] left-0 top-0 w-[1236.809px]" data-name="App">
      <Container523 />
      <Container524 />
      <Container525 />
    </div>
  );
}

function App3() {
  return <div className="absolute h-[859.901px] left-0 top-0 w-[1236.809px]" data-name="App" style={{ backgroundImage: "linear-gradient(145.191deg, rgba(30, 144, 255, 0.1) 0%, rgba(0, 0, 0, 0) 50%, rgba(244, 126, 37, 0.1) 100%)" }} />;
}

function Container526() {
  return (
    <div className="bg-black relative rounded-[14px] shrink-0 size-[39.996px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.624px] border-[rgba(255,255,255,0.08)] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.9)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.624px] relative size-full">
        <p className="css-ew64yg font-['Inter:Bold',sans-serif] font-bold leading-[24px] not-italic relative shrink-0 text-[16px] text-white tracking-[-0.3125px]">PD</p>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]" />
    </div>
  );
}

function Link3() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[38.992px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d4d4d4] text-[14px] top-[0.25px] tracking-[-0.1504px]">Home</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[34.272px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d4d4d4] text-[14px] top-[0.25px] tracking-[-0.1504px]">Work</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="h-[19.998px] relative shrink-0 w-[52.476px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d4d4d4] text-[14px] top-[0.25px] tracking-[-0.1504px]">Contact</p>
      </div>
    </div>
  );
}

function Container528() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.6)] content-stretch flex gap-[31.991px] h-[37.236px] items-start left-0 pb-[0.624px] pl-[24.62px] pr-[0.624px] pt-[8.619px] rounded-[20938700px] top-[2px] w-[238.961px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.624px] border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[20938700px]" />
      <Link3 />
      <Link4 />
      <Link5 />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.8),inset_0px_0px_0px_1px_rgba(255,255,255,0.05)]" />
    </div>
  );
}

function Icon14() {
  return (
    <div className="h-[19.998px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[33.33%]" data-name="Vector">
        <div className="absolute inset-[-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33247 8.33247">
            <path d={svgPaths.p22b1ed00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66649" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[83.33%] left-1/2 right-1/2 top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-50%_-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.66649 3.33299">
            <path d="M0.833247 0.833247V2.49974" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66649" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[8.33%] left-1/2 right-1/2 top-[83.33%]" data-name="Vector">
        <div className="absolute inset-[-50%_-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.66649 3.33299">
            <path d="M0.833247 0.833247V2.49974" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66649" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[20.54%_73.58%_73.58%_20.54%]" data-name="Vector">
        <div className="absolute inset-[-70.92%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.84137 2.84137">
            <path d={svgPaths.p38e53700} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66649" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[73.58%_20.54%_20.54%_73.58%]" data-name="Vector">
        <div className="absolute inset-[-70.92%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.84137 2.84137">
            <path d={svgPaths.p38e53700} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66649" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[8.33%] right-[83.33%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.83px_-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33299 1.66649">
            <path d="M0.833247 0.833247H2.49974" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66649" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[83.33%] right-[8.33%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.83px_-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33299 1.66649">
            <path d="M0.833247 0.833247H2.49974" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66649" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[73.58%_73.58%_20.54%_20.54%]" data-name="Vector">
        <div className="absolute inset-[-70.92%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.84137 2.84137">
            <path d={svgPaths.p89aea00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66649" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[20.54%_20.54%_73.58%_73.58%]" data-name="Vector">
        <div className="absolute inset-[-70.92%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.84137 2.84137">
            <path d={svgPaths.p89aea00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66649" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container529() {
  return (
    <div className="content-stretch flex flex-col h-[19.998px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon14 />
    </div>
  );
}

function ThemeToggle() {
  return (
    <div className="absolute bg-black left-[254.95px] rounded-[20938700px] size-[41.234px] top-0" data-name="ThemeToggle">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[0.624px] pt-[10.618px] px-[10.618px] relative rounded-[inherit] size-full">
        <Container529 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]" />
      <div aria-hidden="true" className="absolute border-[0.624px] border-[rgba(255,255,255,0.08)] border-solid inset-0 pointer-events-none rounded-[20938700px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.9)]" />
    </div>
  );
}

function Container527() {
  return (
    <div className="h-[41.234px] relative shrink-0 w-[296.186px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container528 />
        <ThemeToggle />
      </div>
    </div>
  );
}

function App4() {
  return (
    <div className="absolute content-stretch flex h-[89.225px] items-center justify-between left-0 pl-[23.996px] pr-[23.995px] py-0 top-0 w-[1236.809px]" data-name="App">
      <Container526 />
      <Container527 />
    </div>
  );
}

export default function GlassmorphismPortfolioWebsite() {
  return (
    <div className="bg-white relative size-full" data-name="Glassmorphism Portfolio Website">
      <App />
      <App1 />
      <App2 />
      <App3 />
      <App4 />
    </div>
  );
}