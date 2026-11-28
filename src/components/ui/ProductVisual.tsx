import React, { useState } from 'react';

interface ProductVisualProps {
  imageUrl?: string;
  illustrationKey: string;
  alt: string;
  className?: string;
}

const STUDIO_BG_BY_KEY: Record<string, string> = {
  hilsa: 'bg-[#EEF5F2]',
  rui: 'bg-[#EEF5F2]',
  prawn: 'bg-[#FBF3EE]',
  eggplant: 'bg-[#F5F2F7]',
  mango: 'bg-[#FBF7EB]',
  eggs: 'bg-[#F7F5EE]',
  mustard_oil: 'bg-[#FBF6E9]',
  rice: 'bg-[#F5F6F0]',
  polao_rice: 'bg-[#F5F6F0]',
  potato: 'bg-[#F6F3EC]',
  onion: 'bg-[#F9F1F3]',
  tomato: 'bg-[#FDF1EE]',
  okra: 'bg-[#EEF6EC]',
  spinach: 'bg-[#F8EFF2]',
  coconut: 'bg-[#EEF6EC]',
  guava: 'bg-[#F2F7EE]',
  beef: 'bg-[#FAF0F0]',
  chicken: 'bg-[#FBF4EC]',
  milk: 'bg-[#F2F7F4]',
  doi: 'bg-[#F8F1EC]',
  lentils: 'bg-[#FAF2EC]',
  turmeric: 'bg-[#FCF5E6]',
  tea: 'bg-[#EEF5EE]',
  bread: 'bg-[#F8F3EB]',
  dishwash: 'bg-[#EEF7F0]',
  garlic: 'bg-[#F6F5F0]',
  ghee: 'bg-[#FCF6E4]',
  honey: 'bg-[#FCF5E4]',
};

function StudioBotanicalSvg({ keyName }: { keyName: string }) {
  switch (keyName) {
    case 'rice':
    case 'polao_rice':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <rect x="44" y="22" width="72" height="80" rx="10" fill="#E6D7BE" stroke="#174D35" strokeWidth="2" />
          <path d="M44 36h72" stroke="#174D35" strokeWidth="2" />
          <rect x="56" y="48" width="48" height="24" rx="4" fill="#FFFFFF" stroke="#C0C9C1" strokeWidth="1.5" />
          <ellipse cx="70" cy="86" rx="6" ry="3" fill="#FFFFFF" />
          <ellipse cx="82" cy="84" rx="6" ry="3" fill="#FFFFFF" />
          <ellipse cx="92" cy="88" rx="6" ry="3" fill="#FFFFFF" />
          <path d="M80 54c-4 5-4 10 0 13 4-3 4-8 0-13z" fill="#70A85A" />
        </svg>
      );
    case 'potato':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <ellipse cx="64" cy="68" rx="30" ry="22" transform="rotate(-12 64 68)" fill="#D6B07B" stroke="#8C673A" strokeWidth="2" />
          <ellipse cx="100" cy="64" rx="26" ry="20" transform="rotate(14 100 64)" fill="#C69D66" stroke="#8C673A" strokeWidth="2" />
          <circle cx="54" cy="64" r="2" fill="#8C673A" />
          <circle cx="72" cy="74" r="2" fill="#8C673A" />
          <circle cx="104" cy="60" r="2" fill="#8C673A" />
        </svg>
      );
    case 'onion':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <path d="M68 30c-1 9-16 18-16 36 0 16 11 26 24 26s24-10 24-26c0-18-15-27-16-36" fill="#A84A69" stroke="#6E2840" strokeWidth="2" />
          <path d="M76 30c0 16-8 32-8 62M76 30c0 16 8 32 8 62" stroke="#D17B96" strokeWidth="1.5" fill="none" />
          <path d="M72 22l4 8 4-8" stroke="#70A85A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <circle cx="66" cy="66" r="24" fill="#D9483B" stroke="#9E2A20" strokeWidth="2" />
          <circle cx="98" cy="70" r="21" fill="#E3584B" stroke="#9E2A20" strokeWidth="2" />
          <path d="M66 42l-6-7m6 7l6-7m-6 7v-9" stroke="#366A24" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M98 49l-5-6m5 6l5-6m-5 6v-7" stroke="#366A24" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'okra':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <path d="M46 84c14-14 34-36 58-48 4-2 8 2 6 6-12 24-34 44-48 58-5 4-12 3-16-1s-4-11 0-15z" fill="#5A9A45" stroke="#174D35" strokeWidth="2" />
          <path d="M62 88c14-14 32-32 54-44 3-2 7 2 5 5-12 22-30 40-44 54-4 4-11 3-15-1s-4-10 0-14z" fill="#70A85A" stroke="#174D35" strokeWidth="2" />
        </svg>
      );
    case 'spinach':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <path d="M78 96V56" stroke="#8C2D49" strokeWidth="3" strokeLinecap="round" />
          <path d="M78 72c-22-4-32-24-22-40 16 2 28 18 22 40z" fill="#A63453" stroke="#6E1E35" strokeWidth="2" />
          <path d="M78 66c22-4 32-24 22-40-16 2-28 18-22 40z" fill="#B84262" stroke="#6E1E35" strokeWidth="2" />
          <path d="M78 54c-10-16-8-30 0-34 8 4 10 18 0 34z" fill="#70A85A" stroke="#174D35" strokeWidth="2" />
        </svg>
      );
    case 'rui':
    case 'prawn':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <ellipse cx="80" cy="64" rx="44" ry="20" fill="#B8CCD0" stroke="#174D35" strokeWidth="2" />
          <path d="M36 64l-14-12v24l14-12z" fill="#9BB3B8" stroke="#174D35" strokeWidth="2" />
          <circle cx="106" cy="59" r="3" fill="#174D35" />
          <path d="M62 52c6 8 6 16 0 24M78 50c6 10 6 18 0 28" stroke="#78837B" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'beef':
    case 'chicken':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <rect x="34" y="34" width="92" height="54" rx="12" fill="#FFFFFF" stroke="#C0C9C1" strokeWidth="2" />
          <path d="M52 54c12-10 42-10 54 2 8 8 4 20-12 22-18 2-46 0-48-12-1-5 2-9 6-12z" fill="#C4534B" />
          <path d="M64 56c10 4 18 8 28 4" stroke="#F8E7E5" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'milk':
    case 'doi':
    case 'ghee':
    case 'honey':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <path d="M62 28h36v12l8 16v38a8 8 0 0 1-8 8H62a8 8 0 0 1-8-8V56l8-16V28z" fill={keyName === 'honey' || keyName === 'ghee' ? '#F4B942' : '#FFFFFF'} stroke="#174D35" strokeWidth="2" />
          <rect x="60" y="22" width="40" height="8" rx="3" fill="#174D35" />
          <rect x="60" y="60" width="40" height="22" rx="4" fill="#EAF3E9" />
        </svg>
      );
    case 'coconut':
    case 'guava':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <circle cx="80" cy="64" r="28" fill="#70A85A" stroke="#174D35" strokeWidth="2" />
          <path d="M68 38l12-10 12 10" stroke="#174D35" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="70" cy="56" r="5" fill="#9CD3B3" opacity="0.6" />
        </svg>
      );
    case 'lentils':
    case 'turmeric':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <path d="M40 64c0 18 18 30 40 30s40-12 40-30H40z" fill="#C97B4B" stroke="#174D35" strokeWidth="2" />
          <ellipse cx="80" cy="64" rx="40" ry="10" fill={keyName === 'turmeric' ? '#F4B942' : '#E37C54'} stroke="#174D35" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" aria-hidden="true">
          <rect x="46" y="28" width="68" height="68" rx="14" fill="#EAF3E9" stroke="#174D35" strokeWidth="2" />
          <path d="M80 42c-12 10-12 24 0 34 12-10 12-24 0-34z" fill="#70A85A" />
          <path d="M80 46v28" stroke="#174D35" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ProductVisual({ imageUrl, illustrationKey, alt, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const bgClass = STUDIO_BG_BY_KEY[illustrationKey] ?? 'bg-[#F7F8F2]';

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden ${bgClass} ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${bgClass} ${className}`}
      role="img"
      aria-label={alt}
    >
      <StudioBotanicalSvg keyName={illustrationKey} />
    </div>
  );
}
