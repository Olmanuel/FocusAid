import svgPaths from "./svg-jindv2zhbs";
import imgRectangle from "figma:asset/4f2dd2de4e267b10d29393c13244a18f3e542b3b.png";
import imgImage1 from "figma:asset/d3679511b6b9a89d8a576fd6e8b6ab98a70f5b3e.png";

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center leading-[0] not-italic relative shrink-0 w-[400px] whitespace-nowrap" data-name="Container">
      <div className="flex flex-col font-['Inter_Display:Medium',sans-serif] justify-center relative shrink-0 text-[#101928] text-[24px]" style={{ fontFeatureSettings: "'cv09', 'ss11', 'calt' 0, 'liga' 0" }}>
        <p className="leading-[32px]">Reset Password</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#99a0ae] text-[16px] tracking-[-0.176px]" style={{ fontFeatureSettings: "'cv09', 'ss11', 'calt' 0, 'liga' 0" }}>
        <p className="leading-[24px]">Enter your new password to reset password.</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <Container2 />
    </div>
  );
}

function LeftContent() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px overflow-clip relative" data-name="Left Content">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[20px] min-h-px min-w-px not-italic relative text-[#0e121b] text-[14px] tracking-[-0.084px]" style={{ fontFeatureSettings: "'cv09', 'ss11', 'calt' 0, 'liga' 0" }}>{`• • • • • • • • • • `}</p>
    </div>
  );
}

function RightContent() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Right Content">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="icon / eye-slash">
        <div className="absolute inset-[12.5%_6.61%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3563 15">
            <g id="icon">
              <path d={svgPaths.p2b903500} fill="var(--fill-0, #667185)" />
              <path d={svgPaths.p334a0200} fill="var(--fill-0, #667185)" />
              <path d={svgPaths.p22443bb0} fill="var(--fill-0, #667185)" />
              <path d={svgPaths.p70aa070} fill="var(--fill-0, #667185)" />
              <path d={svgPaths.p2ddf2c80} fill="var(--fill-0, #667185)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function InputFrame() {
  return (
    <div className="bg-white h-[56px] relative rounded-[10px] shrink-0 w-full" data-name="Input Frame">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[16px] relative size-full">
          <LeftContent />
          <RightContent />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d5e2ff] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function LabelFrame() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Label + Frame">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#101928] text-[14px] tracking-[-0.084px] w-full" style={{ fontFeatureSettings: "'cv09', 'ss11', 'calt' 0, 'liga' 0" }}>
        <p className="leading-[20px]">New Password</p>
      </div>
      <InputFrame />
    </div>
  );
}

function LeftContent1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px overflow-clip relative" data-name="Left Content">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[20px] min-h-px min-w-px not-italic relative text-[#0e121b] text-[14px] tracking-[-0.084px]" style={{ fontFeatureSettings: "'cv09', 'ss11', 'calt' 0, 'liga' 0" }}>{`• • • • • • • • • • `}</p>
    </div>
  );
}

function RightContent1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Right Content">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="icon / eye-slash">
        <div className="absolute inset-[12.5%_6.61%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3563 15">
            <g id="icon">
              <path d={svgPaths.p2b903500} fill="var(--fill-0, #667185)" />
              <path d={svgPaths.p334a0200} fill="var(--fill-0, #667185)" />
              <path d={svgPaths.p22443bb0} fill="var(--fill-0, #667185)" />
              <path d={svgPaths.p70aa070} fill="var(--fill-0, #667185)" />
              <path d={svgPaths.p2ddf2c80} fill="var(--fill-0, #667185)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function InputFrame1() {
  return (
    <div className="bg-white h-[56px] relative rounded-[10px] shrink-0 w-full" data-name="Input Frame">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[16px] relative size-full">
          <LeftContent1 />
          <RightContent1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d5e2ff] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function LabelFrame1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Label + Frame">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#101928] text-[14px] tracking-[-0.084px] w-full" style={{ fontFeatureSettings: "'cv09', 'ss11', 'calt' 0, 'liga' 0" }}>
        <p className="leading-[20px]">Confirm New Password</p>
      </div>
      <InputFrame1 />
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[400px]" data-name="Input">
      <LabelFrame />
      <LabelFrame1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Input />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" style={{ fontFeatureSettings: "'cv01', 'cv03', 'cv04'" }}>
        <p className="leading-[1.45]">Reset Password</p>
      </div>
    </div>
  );
}

function ButtonPrimary() {
  return (
    <div className="bg-[#335cff] relative rounded-[10px] shrink-0 w-full" data-name="Button / primary">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[24px] py-[16px] relative w-full">
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full" data-name="Container">
      <Frame1 />
      <ButtonPrimary />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0" data-name="Container">
      <Container1 />
      <Container3 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white content-stretch flex items-start px-[28px] py-[32px] relative rounded-[20px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e1e4ea] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Container />
    </div>
  );
}

function Frame3() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-center left-1/2 top-[281px]">
      <Frame2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[24px] content-stretch flex gap-[12px] items-center left-[calc(50%+0.5px)]">
      <div className="bg-[#335cff] overflow-clip relative rounded-[999px] shrink-0 size-[24px]" data-name="Apex">
        <div className="absolute inset-[40.83%_14.94%_22.5%_29.94%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.2272 8.8">
            <path d={svgPaths.p32e72d00} fill="url(#paint0_linear_1_18105)" id="Vector" opacity="0.48" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_18105" x1="6.61362" x2="6.61362" y1="0" y2="13.3439">
                <stop offset="0.313079" stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-[22.5%_34.77%_40.83%_14.77%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.1083 8.8">
            <path d={svgPaths.p32226280} fill="url(#paint0_linear_1_18097)" id="Vector" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_18097" x1="6.0542" x2="6.0542" y1="0" y2="11.6367">
                <stop offset="0.38239" stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <p className="font-['General_Sans:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#3e3838] text-[16px] whitespace-nowrap" style={{ fontFeatureSettings: "'salt'" }}>
        <span className="font-['SF_Pro_Display:Regular',sans-serif] leading-[normal]">{`Built by `}</span>
        <span className="font-['SF_Pro_Display:Bold',sans-serif] leading-[normal]" style={{ fontFeatureSettings: "'salt'" }}>
          Susan Pepple
        </span>
        <span className="font-['SF_Pro_Display:Regular',sans-serif] leading-[normal]">{`. `}</span>
      </p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <div className="bg-[#335cff] overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-name="Apex">
        <div className="absolute inset-[40.83%_14.94%_22.5%_29.94%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.2725 23.4667">
            <path d={svgPaths.p25d78100} fill="url(#paint0_linear_1_19338)" id="Vector" opacity="0.48" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_19338" x1="17.6363" x2="17.6363" y1="0" y2="35.5838">
                <stop offset="0.313079" stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-[22.5%_34.77%_40.83%_14.77%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32.2887 23.4667">
            <path d={svgPaths.pd6b2f30} fill="url(#paint0_linear_1_19314)" id="Vector" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_19314" x1="16.1445" x2="16.1445" y1="0" y2="31.0311">
                <stop offset="0.38239" stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <p className="font-['Inter_Display:Medium',sans-serif] leading-[40px] not-italic relative shrink-0 text-[#335cff] text-[32px] tracking-[-0.16px] whitespace-nowrap" style={{ fontFeatureSettings: "'cv09', 'ss11', 'calt' 0, 'liga' 0" }}>
        Focus Aid
      </p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[21px] items-center left-1/2 top-[178px]">
      <Frame4 />
      <div className="flex h-[54px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "18" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[54px]">
            <div className="absolute inset-[-2px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 2">
                <line id="Line 1" stroke="var(--stroke-0, #2B303B)" strokeWidth="2" x2="54" y1="1" y2="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="h-[45px] relative shrink-0 w-[174px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
    </div>
  );
}

export default function ForgotPassword() {
  return (
    <div className="bg-white relative size-full" data-name="Forgot Password">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[900px] left-1/2 overflow-clip top-1/2 w-[1440px]" data-name="Shadow Moving Compnent">
        <div className="-translate-x-1/2 absolute left-[calc(50%-818px)] size-[876px] top-[-557px]">
          <div className="absolute inset-[-45.66%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1676 1676">
              <g filter="url(#filter0_f_1_19328)" id="Ellipse 4">
                <circle cx="838" cy="838" fill="var(--fill-0, #FF9B86)" r="438" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1676" id="filter0_f_1_19328" width="1676" x="0" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feGaussianBlur result="effect1_foregroundBlur_1_19328" stdDeviation="200" />
                </filter>
              </defs>
            </svg>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute left-[calc(50%+768px)] size-[876px] top-[483px]">
          <div className="absolute inset-[-45.66%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1676 1676">
              <g filter="url(#filter0_f_1_19336)" id="Ellipse 5">
                <circle cx="838" cy="838" fill="var(--fill-0, #335CFF)" r="438" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1676" id="filter0_f_1_19336" width="1676" x="0" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feGaussianBlur result="effect1_foregroundBlur_1_19336" stdDeviation="200" />
                </filter>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bg-size-[1920.7999420166016px_1080.4499673843384px] bg-top-left inset-0 mix-blend-overlay opacity-20" data-name="Rectangle" style={{ backgroundImage: `url('${imgRectangle}')` }} />
      <Frame3 />
      <Frame />
      <Frame5 />
    </div>
  );
}