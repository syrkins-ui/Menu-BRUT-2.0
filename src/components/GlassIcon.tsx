import React from 'react';

interface GlassIconProps {
  color: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function GlassIcon({ color, size = 'md' }: GlassIconProps) {
  const sizeConfig = {
    sm: {
      outer: 'w-5 h-5 min-w-[20px] p-[2px]',
      innerBorder: 'border-[0.5px]',
    },
    md: {
      outer: 'w-7 h-7 min-w-[28px] p-[2.5px]',
      innerBorder: 'border-[0.5px]',
    },
    lg: {
      outer: 'w-10 h-10 min-w-[40px] p-[3.5px]',
      innerBorder: 'border-[0.75px]',
    },
  }[size];

  return (
    <div
      className={`rounded-full shrink-0 flex items-center justify-center transition-all duration-200 border border-[#233426]/30 bg-white/40 shadow-xs ${sizeConfig.outer}`}
      style={{
        // Тонкая элегантная внешняя обводка с небольшим воздушным отступом от кружка
        borderColor: 'rgba(35, 52, 38, 0.32)',
      }}
    >
      <div
        className="w-full h-full rounded-full shrink-0 transition-transform duration-200 shadow-[inset_0_1px_1.5px_rgba(0,0,0,0.06)]"
        style={{
          backgroundColor: color,
          border: '0.5px solid rgba(0, 0, 0, 0.08)',
        }}
      />
    </div>
  );
}

