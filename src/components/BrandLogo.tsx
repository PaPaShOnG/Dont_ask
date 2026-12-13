import { useState } from 'react';

export const LOGO_IMAGE_PATH = '/assets/aistudio/_________aba7ca53.PNG';

interface BrandLogoProps {
  size?: 'sm' | 'lg';
}

export function BrandLogo({ size = 'sm' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (size === 'lg') {
    return (
      <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#D4AF37]/35 bg-[#1B1611] p-1.5 shadow-lg shadow-black/40 shrink-0">
        {!imgFailed ? (
          <img
            src={LOGO_IMAGE_PATH}
            alt="โลโก้ ๙ไม่ต้องถาม๙"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain rounded-full"
          />
        ) : (
          <span className="font-sacred text-2xl font-bold text-[#E5C158]">๙</span>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#D4AF37]/40 bg-[#1B1611] p-0.5 shrink-0">
      {!imgFailed ? (
        <img
          src={LOGO_IMAGE_PATH}
          alt="โลโก้ ๙ไม่ต้องถาม๙"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain rounded-full"
        />
      ) : (
        <span className="font-sacred text-sm font-bold text-[#E5C158]">๙</span>
      )}
    </div>
  );
}
