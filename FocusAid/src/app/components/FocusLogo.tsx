interface FocusLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function FocusLogo({ size = 'sm', showText = true }: FocusLogoProps) {
  const boxSize = size === 'sm' ? 24 : size === 'md' ? 36 : 64;
  const textClass = size === 'sm' ? 'text-[16px]' : size === 'md' ? 'text-[22px]' : 'text-[32px]';

  // Small logo paths (24x24 box)
  const smallPath1 = "M2.06824 5.39153C1.84668 5.39153 1.63959 5.50161 1.51564 5.68527L0.115198 7.7604C-0.183617 8.20318 0.133624 8.8 0.667798 8.8H7.52034C7.74191 8.8 7.949 8.68992 8.07294 8.50627L13.112 1.0396C13.4108 0.596825 13.0936 0 12.5594 0H7.92315C7.70158 0 7.49449 0.110077 7.37055 0.293731L4.42574 4.6572C4.11588 5.11634 3.59816 5.39153 3.04425 5.39153H2.06824Z";
  const smallPath2 = "M4.65408 0.618154C4.89875 0.233181 5.32324 0 5.77938 0H11.4405C11.9664 0 12.2853 0.580423 12.0032 1.02426L7.45419 8.18185C7.20952 8.56682 6.78504 8.8 6.32889 8.8H0.667747C0.141862 8.8 -0.176979 8.21958 0.105098 7.77574L4.65408 0.618154Z";

  // Large logo paths (64x64 box)
  const largePath1 = "M5.51532 14.3774C4.92447 14.3774 4.37224 14.671 4.04172 15.1607L0.307196 20.6944C-0.489647 21.8751 0.356332 23.4667 1.78079 23.4667H20.0542C20.6451 23.4667 21.1973 23.1731 21.5278 22.6834L34.9653 2.77227C35.7622 1.59153 34.9162 0 33.4917 0H21.1284C20.5375 0 19.9853 0.293539 19.6548 0.783283L11.802 12.4192C10.9757 13.6436 9.59509 14.3774 8.11799 14.3774H5.51532Z";
  const largePath2 = "M12.4109 1.64841C13.0633 0.621817 14.1953 0 15.4117 0H30.5081C31.9104 0 32.7607 1.54779 32.0085 2.73135L19.8778 21.8183C19.2254 22.8449 18.0934 23.4667 16.877 23.4667H1.78066C0.378298 23.4667 -0.471944 21.9189 0.280262 20.7353L12.4109 1.64841Z";

  const isSmall = size === 'sm';
  const isMed = size === 'md';

  return (
    <div className="flex items-center gap-2">
      <div
        className="relative rounded-full bg-[#335cff] overflow-hidden flex-shrink-0"
        style={{ width: boxSize, height: boxSize }}
      >
        {isSmall || isMed ? (
          <>
            <div
              className="absolute"
              style={{
                inset: `${boxSize * 0.4083}px ${boxSize * 0.1494}px ${boxSize * 0.225}px ${boxSize * 0.2994}px`,
              }}
            >
              <svg
                className="absolute block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 13.2272 8.8"
              >
                <path d={smallPath1} fill="white" opacity="0.48" />
              </svg>
            </div>
            <div
              className="absolute"
              style={{
                inset: `${boxSize * 0.225}px ${boxSize * 0.3477}px ${boxSize * 0.4083}px ${boxSize * 0.1477}px`,
              }}
            >
              <svg
                className="absolute block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 12.1083 8.8"
              >
                <path d={smallPath2} fill="white" />
              </svg>
            </div>
          </>
        ) : (
          <>
            <div
              className="absolute"
              style={{ inset: `${boxSize * 0.4083}px ${boxSize * 0.1494}px ${boxSize * 0.225}px ${boxSize * 0.2994}px` }}
            >
              <svg
                className="absolute block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 35.2725 23.4667"
              >
                <path d={largePath1} fill="white" opacity="0.48" />
              </svg>
            </div>
            <div
              className="absolute"
              style={{ inset: `${boxSize * 0.225}px ${boxSize * 0.3477}px ${boxSize * 0.4083}px ${boxSize * 0.1477}px` }}
            >
              <svg
                className="absolute block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 32.2887 23.4667"
              >
                <path d={largePath2} fill="white" />
              </svg>
            </div>
          </>
        )}
      </div>
      {showText && (
        <span
          className={`font-medium text-[#335cff] tracking-tight ${textClass}`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Focus Aid
        </span>
      )}
    </div>
  );
}
