import React from 'react';
import { Language } from '../types';

interface ArgentinaMapProps {
  highlighted?: 'mendoza' | 'patagonia' | 'salta' | 'buenos_aires' | 'none';
  regionName: string;
  description?: string;
  currentLanguage?: Language;
}

export default function ArgentinaMap({
  highlighted = 'mendoza',
  regionName,
  description,
  currentLanguage = 'ES'
}: ArgentinaMapProps) {
  // Coordinates and rich terroir descriptions
  const regionData: Record<
    string,
    {
      x: number;
      y: number;
      defaultDesc: Record<Language, string>;
    }
  > = {
    mendoza: {
      x: 70,
      y: 154,
      defaultDesc: {
        ES: 'Valle de Uco y Luján de Cuyo al pie de los Andes (900–1.450 msnm). Suelos aluviales, pedregosos y calcáreos con clima semidesértico andino de gran insolación y agua pura de deshielo.',
        PT: 'Valle de Uco e Luján de Cuyo aos pés dos Andes (900–1.450m de altitude). Solos aluviais, pedregosos e calcários com clima semidesértico andino ensolarado e degelo puro.',
        EN: 'Uco Valley & Luján de Cuyo at the foot of the Andes (900–1,450m elevation). Alluvial, gravelly, and limestone soils under high-altitude Andean sunshine with pure glacial meltwater.',
        RU: 'Валле-де-Уко и Лухан-де-Куйо у подножия Анд (высота 900–1450 м). Аллювиальные, каменистые и известняковые почвы, сухой высокогорный климат с чистейшей талой ледниковой водой.'
      }
    },
    salta: {
      x: 77,
      y: 54,
      defaultDesc: {
        ES: 'Valles Calchaquíes y Cafayate (1.700–3.000 msnm). Uno de los viñedos más altos del mundo, con suelos arenosos profundos, radiación UV pura y enorme amplitud térmica que fija aromas vibrantes.',
        PT: 'Valles Calchaquíes e Cafayate (1.700–3.000m de altitude). Um dos vinhedos mais altos do mundo com solos arenosos e profunda amplitude térmica.',
        EN: 'Calchaquí Valleys & Cafayate (1,700–3,000m elevation). Among the highest vineyards on Earth, with deep sandy-gravel soils, intense UV clarity, and vast diurnal temperature swings.',
        RU: 'Долины Кальчаки и Кафаяте (высота 1700–3000 м). Одни из самых высокогорных терруаров планеты с глубокими песчаными почвами, мощным солнцем и резким перепадом температур.'
      }
    },
    buenos_aires: {
      x: 162,
      y: 172,
      defaultDesc: {
        ES: 'Costa Atlántica y Chapadmalal (20–60 msnm). El único terroir marítimo de Argentina, con suelos arcillosos sobre tosca calcárea, niebla marina y brisas oceánicas que forjan una acidez crocante.',
        PT: 'Costa Atlântica e Chapadmalal (20–60m de altitude). O único terroir marítimo da Argentina, com solos argilosos sobre calcário e brisa marinha refrescante.',
        EN: 'Atlantic Coast & Chapadmalal (20–60m elevation). Argentina’s unique maritime terroir, with clay-loam over calcareous bedrock, cool sea fog, and crisp oceanic breezes.',
        RU: 'Атлантическое побережье и Чападмалаль (высота 20–60 м). Единственный океанический терруар Аргентины: глинисто-известняковые почвы, морские туманы и соленый бриз.'
      }
    },
    patagonia: {
      x: 82,
      y: 226,
      defaultDesc: {
        ES: 'Alto Valle del Río Negro y Neuquén (250–400 msnm). Clima austral templado-frío y seco con suelos aluviales limosos; maduración lenta y equilibrada ideal para Pinot Noir y Chardonnay.',
        PT: 'Alto Valle del Río Negro e Neuquén (250–400m de altitude). Clima austral frio e seco com maturação lenta e equilibrada.',
        EN: 'Alto Valle del Río Negro & Neuquén (250–400m elevation). Cold and dry austral climate with alluvial silt and river pebbles, yielding slow, refined ripening for classic sparkling bases.',
        RU: 'Верхняя долина Рио-Негро и Неукен (высота 250–400 м). Прохладный южный климат и илисто-галечные почвы, обеспечивающие идеальное медленное созревание винограда.'
      }
    }
  };

  const currentRegion = highlighted !== 'none' ? regionData[highlighted] : null;
  const displayDesc =
    description ||
    (currentRegion ? currentRegion.defaultDesc[currentLanguage] || currentRegion.defaultDesc.ES : '');

  return (
    <div
      className="bg-[#FAF8F5] border border-[#E4DFD5] rounded-xl p-3 sm:p-3.5 shadow-xs flex flex-row items-center gap-3.5 relative overflow-hidden select-none"
      id="argentina-map-card"
    >
      {/* Compact map on the left */}
      <div className="w-14 sm:w-16 h-28 sm:h-32 relative flex items-center justify-center bg-white/80 rounded-lg border border-[#E8E3DA] p-1 shrink-0 shadow-xs">
        <svg
          viewBox="0 0 220 380"
          className="w-full h-full filter drop-shadow-xs"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wine-pin-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BD2D2D" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#801020" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Clean silhouette outline of Argentina */}
          <path
            d="
              M 66,22
              C 74,19 92,18 108,21
              C 122,23 132,32 142,42
              C 152,48 168,43 176,45
              C 182,50 178,58 170,64
              C 162,70 152,78 146,88
              C 142,98 138,112 137,122
              C 137,132 145,136 154,142
              C 164,148 174,158 175,168
              C 176,178 168,188 158,194
              C 148,200 138,205 132,214
              C 125,224 118,228 126,236
              C 133,243 124,254 116,258
              C 114,268 119,278 120,288
              C 121,298 112,308 106,316
              C 100,324 96,334 94,345
              C 88,348 82,342 79,336
              C 76,322 75,302 73,284
              C 70,262 64,242 61,220
              C 58,198 56,176 56,154
              C 56,132 58,108 60,86
              C 62,64 64,42 66,22
              Z
            "
            fill="#F2ECE4"
            stroke="#9A8E7F"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Southern Island (Tierra del Fuego) */}
          <path
            d="M 87,354 C 98,352 112,351 114,354 C 114,362 104,368 96,368 C 90,368 86,362 87,354 Z"
            fill="#F2ECE4"
            stroke="#9A8E7F"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Highlighted terroir zone */}
          {highlighted === 'mendoza' && (
            <path
              d="M 57,136 C 68,135 78,136 84,142 C 86,155 83,168 78,175 C 68,175 60,172 57,166 Z"
              fill="url(#wine-pin-gradient)"
              stroke="#6B0E1E"
              strokeWidth="1"
              opacity="0.9"
            />
          )}

          {highlighted === 'salta' && (
            <path
              d="M 66,36 C 76,34 86,36 90,44 C 91,55 88,65 82,70 C 72,70 65,65 63,56 Z"
              fill="url(#wine-pin-gradient)"
              stroke="#6B0E1E"
              strokeWidth="1"
              opacity="0.9"
            />
          )}

          {highlighted === 'buenos_aires' && (
            <path
              d="M 148,154 C 160,150 172,156 174,168 C 172,179 164,188 154,188 C 146,182 144,168 148,154 Z"
              fill="url(#wine-pin-gradient)"
              stroke="#6B0E1E"
              strokeWidth="1"
              opacity="0.9"
            />
          )}

          {highlighted === 'patagonia' && (
            <path
              d="M 64,216 C 85,214 105,216 112,224 C 110,236 95,244 80,244 C 68,242 62,232 64,216 Z"
              fill="url(#wine-pin-gradient)"
              stroke="#6B0E1E"
              strokeWidth="1"
              opacity="0.9"
            />
          )}

          {/* Precise vineyard glowing pin */}
          {currentRegion && (
            <g transform={`translate(${currentRegion.x}, ${currentRegion.y})`}>
              <circle cx="0" cy="0" r="9" fill="#BD2D2D" opacity="0.25" className="animate-ping" />
              <circle cx="0" cy="0" r="5" fill="#801020" opacity="0.4" />
              <circle cx="0" cy="0" r="3.2" fill="#BD2D2D" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="0" cy="0" r="1.1" fill="#FDE047" />
            </g>
          )}
        </svg>
      </div>

      {/* Terroir & Origin editorial details panel on the right */}
      <div className="flex flex-col justify-center flex-1 min-w-0 py-0.5">
        {/* Single clean region title */}
        <h4 className="font-serif text-base sm:text-lg font-bold text-brand-charcoal leading-snug">
          {regionName}
        </h4>

        {/* Cohesive terroir narrative description including altitude, soils & climate */}
        <p className="font-sans text-xs sm:text-[13px] text-brand-charcoal/75 mt-1 leading-relaxed">
          {displayDesc}
        </p>
      </div>
    </div>
  );
}
