import React, { useState } from 'react';
import { getWineBottleImageUrl } from '../utils/wineImages';

interface WineBottleProps {
  color: string;
  name: string;
  style: string;
  className?: string;
  imageUrl?: string;
}

export default function WineBottle({ color, name, style, className = "", imageUrl }: WineBottleProps) {
  const [imageError, setImageError] = useState(false);

  // Use the custom imageUrl if provided, otherwise search in our preset maps
  const cleanName = (name || '').replace(/\n/g, ' ').trim();
  const finalImageUrl = getWineBottleImageUrl({ name, imageUrl });

  const hasPhoto = Boolean(finalImageUrl && !imageError);

  return (
    <div className={`relative w-64 sm:w-80 md:w-96 h-[28rem] sm:h-[36rem] md:h-[44rem] flex items-center justify-center select-none ${className}`} id="wine-bottle-container">
      {/* Absolute Glow Background matching the wine's color profile */}
      <div 
        className="absolute w-44 sm:w-56 md:w-64 h-[20rem] sm:h-[26rem] md:h-[32rem] rounded-full blur-3xl opacity-25 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: color }}
      />
      
      {hasPhoto ? (
        /* Real Transparent Bottle Photo */
        <img 
          src={finalImageUrl} 
          alt={cleanName}
          onError={() => setImageError(true)}
          className={`h-full w-auto object-contain filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.18)] transition-transform duration-500 hover:scale-[1.03] z-10 ${
            name === 'Cru Désiré Rosé de Noir' ? 'mix-blend-multiply' : ''
          }`}
          referrerPolicy="no-referrer"
        />
      ) : (
        /* Handcrafted Pet-Nat Artisan Bottle Vector (e.g. for Margarita Para Los Chanchos) */
        <div className="h-full w-auto aspect-[1/3.2] flex flex-col items-center justify-center relative filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.22)] z-10 hover:scale-[1.02] transition-transform duration-500">
          <svg viewBox="0 0 140 420" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Pet-Nat Champagne Bottle Glass Gradient */}
              <linearGradient id="petnat-glass" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2A3025" stopOpacity="0.85" />
                <stop offset="25%" stopColor="#4A5642" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#7E8F72" stopOpacity="0.15" />
                <stop offset="75%" stopColor="#4A5642" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#1E241A" stopOpacity="0.9" />
              </linearGradient>

              {/* Natural Wine Liquid Gradient with Authentic Wine Color Tone */}
              <linearGradient id="wine-liquid" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={color} stopOpacity="0.9" />
                <stop offset="40%" stopColor={color} stopOpacity="0.7" />
                <stop offset="60%" stopColor={color} stopOpacity="0.8" />
                <stop offset="100%" stopColor={color} stopOpacity="0.95" />
              </linearGradient>

              {/* Metallic Silver Crown Cap */}
              <linearGradient id="crown-cap" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4D4D8" />
                <stop offset="40%" stopColor="#F4F4F5" />
                <stop offset="70%" stopColor="#A1A1AA" />
                <stop offset="100%" stopColor="#71717A" />
              </linearGradient>
            </defs>

            {/* Liquid Fill Inside Bottle */}
            <path
              d="
                M 56,120
                C 56,150 24,195 24,250
                L 24,395
                C 24,402 30,408 40,408
                L 100,408
                C 110,408 116,402 116,395
                L 116,250
                C 116,195 84,150 84,120
                Z
              "
              fill="url(#wine-liquid)"
            />

            {/* Fine natural carbonation bubbles inside bottle */}
            <g opacity="0.6" fill="#FFFFFF">
              <circle cx="68" cy="380" r="1.5" />
              <circle cx="52" cy="360" r="1" />
              <circle cx="82" cy="340" r="1.8" />
              <circle cx="62" cy="310" r="1.2" />
              <circle cx="74" cy="280" r="1.5" />
              <circle cx="48" cy="260" r="1" />
              <circle cx="88" cy="240" r="1.3" />
              <circle cx="66" cy="200" r="1.6" />
              <circle cx="72" cy="160" r="1.2" />
            </g>

            {/* Glass Bottle Body Outline */}
            <path
              d="
                M 60,35
                L 60,80
                C 60,135 20,185 20,245
                L 20,400
                C 20,410 28,414 40,414
                L 100,414
                C 112,414 120,410 120,400
                L 120,245
                C 120,185 80,135 80,80
                L 80,35
                Z
              "
              fill="url(#petnat-glass)"
              stroke="#E2DCD2"
              strokeWidth="1.2"
            />

            {/* Left Glass Specular Light Reflection */}
            <path
              d="
                M 62,80
                C 62,135 24,185 24,245
                L 24,395
              "
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.35"
            />

            {/* Right Glass Rim Specular Reflection */}
            <path
              d="
                M 116,245
                L 116,395
              "
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.25"
            />

            {/* Artisan Minimalist Front Label */}
            <rect
              x="30"
              y="235"
              width="80"
              height="115"
              rx="4"
              fill="#FBF9F5"
              stroke="#D6CEBE"
              strokeWidth="1"
            />

            {/* Label Typography & Details */}
            <text x="70" y="258" textAnchor="middle" fill="#801020" fontSize="8" fontWeight="bold" fontFamily="sans-serif" letterSpacing="2">
              PÉT-NAT
            </text>
            <text x="70" y="276" textAnchor="middle" fill="#1C1917" fontSize="10.5" fontWeight="bold" fontFamily="serif">
              MARGARITA
            </text>
            <text x="70" y="290" textAnchor="middle" fill="#1C1917" fontSize="8.5" fontWeight="600" fontFamily="serif">
              PARA LOS CHANCHOS
            </text>

            {/* Small artisan flower / piglet symbol */}
            <circle cx="70" cy="308" r="4" fill="#D48488" opacity="0.4" />
            <circle cx="70" cy="308" r="2" fill="#801020" />

            <text x="70" y="328" textAnchor="middle" fill="#78716C" fontSize="6.5" fontWeight="600" fontFamily="sans-serif" letterSpacing="1">
              VALLE DE UCO • MENDOZA
            </text>
            <text x="70" y="339" textAnchor="middle" fill="#A8A29E" fontSize="5.5" fontFamily="sans-serif">
              100% NATURAL • SIN FILTRAR
            </text>

            {/* Crown Cap (Chapa) on the neck */}
            <path
              d="
                M 56,26
                L 84,26
                L 85,35
                C 85,37 83,38 80,38
                L 60,38
                C 57,38 55,37 55,35
                Z
              "
              fill="url(#crown-cap)"
              stroke="#71717A"
              strokeWidth="0.8"
            />
            {/* Crown Cap Crimped Edge */}
            <line x1="57" y1="36" x2="83" y2="36" stroke="#52525B" strokeWidth="1" strokeDasharray="2 1.5" />
          </svg>
        </div>
      )}
    </div>
  );
}
