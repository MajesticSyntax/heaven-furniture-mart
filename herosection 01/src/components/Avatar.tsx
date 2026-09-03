import React from 'react';

interface AvatarProps {
  avatar: string;
  avatarType: 'photo' | 'illustration';
  name: string;
  isActive?: boolean;
}

export const Avatar: React.FC<AvatarProps> = ({ avatar, avatarType, name, isActive }) => {
  if (avatarType === 'photo') {
    return (
      <div
        className={`relative rounded-full overflow-hidden border-2 border-white shadow-md transition-all duration-300 ${
          isActive ? 'w-14 h-14 ring-2 ring-slate-100' : 'w-11 h-11'
        }`}
      >
        <img
          src={avatar}
          alt={name}
          className="w-full h-full object-cover object-top"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  if (avatar === 'avatar-female-1') {
    return (
      <div
        className={`relative rounded-full overflow-hidden border-2 border-white shadow-sm bg-[#eef2f6] flex items-center justify-center transition-all duration-300 ${
          isActive ? 'w-14 h-14' : 'w-11 h-11'
        }`}
      >
        {/* Vector avatar matching female illustration */}
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="64" height="64" fill="#E8EEF5" />
          {/* Hair back */}
          <path d="M18 28C18 17 24 12 32 12C40 12 46 17 46 28C46 38 44 45 42 48H22C20 45 18 38 18 28Z" fill="#7C503D" />
          {/* Body/Clothes */}
          <path d="M16 64C16 52 23 46 32 46C41 46 48 52 48 64H16Z" fill="#475569" />
          {/* Neck */}
          <rect x="28" y="38" width="8" height="9" rx="3" fill="#F8C5A5" />
          {/* Face */}
          <path d="M22 28C22 22.4772 26.4772 18 32 18C37.5228 18 42 22.4772 42 28C42 34.5 37.5 39 32 39C26.5 39 22 34.5 22 28Z" fill="#FFD7BE" />
          {/* Front Hair */}
          <path d="M22 24C23 18 27 15 32 15C36 15 41 17 42 24C40 21 37 20 32 20C27 20 23 22 22 24Z" fill="#5F3A2B" />
          <path d="M21 27C21 23 23 20 25 18C23 21 22 24 22 27H21Z" fill="#5F3A2B" />
          <path d="M43 27C43 23 41 20 39 18C41 21 42 24 42 27H43Z" fill="#5F3A2B" />
          {/* Eyes & Smile */}
          <circle cx="28" cy="28" r="1.5" fill="#334155" />
          <circle cx="36" cy="28" r="1.5" fill="#334155" />
          <path d="M29.5 33C30.5 34.5 33.5 34.5 34.5 33" stroke="#D97757" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // Default / Male illustration (like Vf Qatar)
  return (
    <div
      className={`relative rounded-full overflow-hidden border-2 border-white shadow-sm bg-[#eef2f6] flex items-center justify-center transition-all duration-300 ${
        isActive ? 'w-14 h-14' : 'w-11 h-11'
      }`}
    >
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="64" height="64" fill="#E8EEF5" />
        {/* Hair back */}
        <ellipse cx="32" cy="24" rx="14" ry="12" fill="#334155" />
        {/* Body/Shirt */}
        <path d="M14 64C14 50 22 45 32 45C42 45 50 50 50 64H14Z" fill="#4B6584" />
        <path d="M26 45L32 53L38 45H26Z" fill="#E8EEF5" />
        {/* Neck */}
        <rect x="28" y="36" width="8" height="9" fill="#F8C5A5" />
        {/* Face */}
        <path d="M22 26C22 20.4772 26.4772 16 32 16C37.5228 16 42 20.4772 42 26C42 32.5 37.5 37 32 37C26.5 37 22 32.5 22 26Z" fill="#FFD7BE" />
        {/* Hair Top */}
        <path d="M20 23C21 16 26 13 32 13C38 13 43 16 44 23C40 18 36 17 31 17C26 17 22 19 20 23Z" fill="#1E293B" />
        {/* Eyes & Smile */}
        <circle cx="28" cy="26" r="1.5" fill="#1E293B" />
        <circle cx="36" cy="26" r="1.5" fill="#1E293B" />
        <path d="M30 31.5C30.8 32.5 33.2 32.5 34 31.5" stroke="#D97757" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
};
