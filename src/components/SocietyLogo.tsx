import React from 'react';

interface SocietyLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export default function SocietyLogo({ className = '', size = 48, showText = true }: SocietyLogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SVG Vector Representation of GMC Student Research Society Logo */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-md"
      >
        <defs>
          {/* Gradients to recreate the high-end 3D clay and gold/amber styling */}
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" /> {/* yellow-200 */}
            <stop offset="50%" stopColor="#f59e0b" /> {/* amber-500 */}
            <stop offset="100%" stopColor="#d97706" /> {/* amber-600 */}
          </linearGradient>

          <linearGradient id="bowlCoral" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f87171" /> {/* coral-red light */}
            <stop offset="60%" stopColor="#dc2626" /> {/* red-600 */}
            <stop offset="100%" stopColor="#991b1b" /> {/* red-800 */}
          </linearGradient>

          <linearGradient id="bannerCoral" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f43f5e" /> {/* rose-500 */}
            <stop offset="50%" stopColor="#e11d48" /> {/* rose-600 */}
            <stop offset="100%" stopColor="#be123c" /> {/* rose-700 */}
          </linearGradient>

          <linearGradient id="dnaGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a7f3d0" /> {/* emerald-200 */}
            <stop offset="100%" stopColor="#10b981" /> {/* emerald-550 */}
          </linearGradient>

          {/* Shadow filters for simulated 3D depth */}
          <filter id="shadow3d" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="4" floodColor="#000" floodOpacity="0.25" />
          </filter>
          
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Arcs for Text on Path */}
          <path id="textArcTop" d="M 50,250 A 200,200 0 0,1 450,250" fill="none" />
          <path id="textArcBottom" d="M 430,280 A 180,180 0 0,1 70,280" fill="none" />
        </defs>

        {/* Circular text "RESEARCH SOCIETY" on Top of logo */}
        <g className="font-display font-extrabold" style={{ fontSize: '38px', letterSpacing: '4px' }}>
          <text fill="url(#goldGrad)" filter="url(#shadow3d)">
            <textPath href="#textArcTop" startOffset="50%" textAnchor="middle">
              RESEARCH SOCIETY
            </textPath>
          </text>
        </g>

        {/* Laurel Wreath Crown (Symmetrical leaves on left and right) */}
        <g id="wreath" filter="url(#shadow3d)">
          {/* Left Branch */}
          <path d="M 120,320 C 80,260 80,180 120,120" stroke="url(#goldGrad)" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 4" />
          {/* Leaf nodes left */}
          <g fill="url(#goldGrad)">
            <path d="M 120,320 C 100,310 100,290 120,300 C 130,290 130,315 120,320" />
            <path d="M 103,280 C 83,270 85,250 103,260 C 113,250 115,275 103,280" />
            <path d="M 94,240 C 74,230 76,210 94,220 C 104,210 106,235 94,240" />
            <path d="M 94,195 C 74,185 76,165 94,175 C 104,165 106,190 94,195" />
            <path d="M 105,150 C 85,140 87,120 105,130 C 115,120 117,145 105,150" />
            <path d="M 125,110 C 110,100 112,80 125,90 C 135,80 137,105 125,110" />
          </g>

          {/* Right Branch */}
          <path d="M 380,320 C 420,260 420,180 380,120" stroke="url(#goldGrad)" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 4" />
          {/* Leaf nodes right */}
          <g fill="url(#goldGrad)">
            <path d="M 380,320 C 400,310 400,290 380,300 C 370,290 370,315 380,320" />
            <path d="M 397,280 C 417,270 415,250 397,260 C 387,250 385,275 397,280" />
            <path d="M 406,240 C 426,230 424,210 406,220 C 396,210 394,235 406,240" />
            <path d="M 406,195 C 426,185 424,165 406,175 C 396,165 394,190 406,195" />
            <path d="M 395,150 C 415,140 413,120 395,130 C 385,120 383,145 395,150" />
            <path d="M 375,110 C 390,100 388,80 375,90 C 365,80 363,105 375,110" />
          </g>
        </g>

        {/* 3D Mortar and Pestle Unit */}
        <g id="mortar-pestle" filter="url(#shadow3d)">
          {/* Main Mortar Bowl Background / Outer Rim */}
          <path
            d="M 140,180 Q 250,165 360,180 C 370,220 370,285 350,310 Q 250,350 150,310 C 130,285 130,220 140,180 Z"
            fill="url(#bowlCoral)"
            stroke="#991b1b"
            strokeWidth="3"
          />

          {/* Inner Mortar rim shadows */}
          <ellipse cx="250" cy="183" rx="105" ry="20" fill="#7f1d1d" opacity="0.4" />

          {/* DNA helix embossed on the Mortar bowl */}
          <g filter="url(#glow)">
            {/* Strands */}
            <path
              d="M 230,220 Q 250,220 270,230 Q 250,250 230,250 Q 250,270 270,280"
              stroke="#fbbf24"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M 270,220 Q 250,220 230,230 Q 250,250 270,250 Q 250,270 230,280"
              stroke="#fdba74"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            {/* Rungs */}
            <line x1="235" y1="225" x2="265" y2="225" stroke="#fff" strokeWidth="3" opacity="0.8" />
            <line x1="242" y1="240" x2="258" y2="240" stroke="#fff" strokeWidth="3" opacity="0.8" />
            <line x1="235" y1="255" x2="265" y2="255" stroke="#fff" strokeWidth="3" opacity="0.8" />
            <line x1="242" y1="270" x2="258" y2="270" stroke="#fff" strokeWidth="3" opacity="0.8" />
          </g>

          {/* Golden Pestle Stick rising out from Mortar */}
          <path
            d="M 240,190 L 325,105 C 335,95 355,105 345,125 L 265,200 Z"
            fill="url(#goldGrad)"
            stroke="#b45309"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="335" cy="115" r="14" fill="url(#goldGrad)" />

          {/* Stand Plate of the Mortar */}
          <ellipse cx="250" cy="320" rx="60" ry="12" fill="url(#goldGrad)" stroke="#b45309" strokeWidth="2" />
          <ellipse cx="250" cy="312" rx="50" ry="8" fill="#7f1d1d" opacity="0.3" />

          {/* Active DNA helix rising from the bowl background (the green-gold stand in original) */}
          <g id="rising-dna">
            <path
              d="M 175,175 C 190,140 180,100 195,75"
              stroke="url(#goldGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 210,165 C 175,135 210,110 175,80"
              stroke="url(#dnaGreen)"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Connecting bars */}
            <line x1="185" y1="150" x2="198" y2="148" stroke="#fbbf24" strokeWidth="2" />
            <line x1="184" y1="130" x2="195" y2="128" stroke="#fbbf24" strokeWidth="2" />
            <line x1="183" y1="110" x2="189" y2="108" stroke="#10b981" strokeWidth="2" />
            <line x1="185" y1="90" x2="183" y2="88" stroke="#10b981" strokeWidth="2" />
          </g>
        </g>

        {/* 3D Red Banner Ribbon at bottom with cream letters "RESEARCH SOCIETY" */}
        <g id="ribbon-banner" filter="url(#shadow3d)">
          {/* Back folds of ribbon */}
          <path d="M 85,380 L 120,345 L 120,385 Z" fill="#7f1d1d" />
          <path d="M 415,380 L 380,345 L 380,385 Z" fill="#7f1d1d" />
          
          <path d="M 60,380 L 100,345 L 120,345 L 85,380 Z" fill="#991b1b" />
          <path d="M 440,380 L 400,345 L 380,345 L 415,380 Z" fill="#991b1b" />

          {/* Center Main Ribbon Banner Body */}
          <path
            d="M 100,345 Q 250,330 400,345 C 415,385 415,385 415,385 Q 250,370 85,385 C 85,385 100,345 100,345 Z"
            fill="url(#bannerCoral)"
            stroke="#991b1b"
            strokeWidth="3.5"
          />

          {/* Text inside Ribbon "RESEARCH SOCIETY" */}
          <text
            x="250"
            y="368"
            fontFamily="sans-serif"
            fontWeight="bold"
            fontSize="25"
            fill="#fef3c7" /* warm cream */
            textAnchor="middle"
            letterSpacing="2.5px"
            filter="url(#glow)"
          >
            RESEARCH SOCIETY
          </text>
        </g>

        {/* Double olive-branch scroll/flourish motifs at extremely bottom */}
        <path d="M 210,405 Q 250,420 290,405" stroke="url(#goldGrad)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="250" cy="415" r="8" fill="url(#goldGrad)" />
      </svg>

      {/* Brand typographic side text */}
      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-display font-black tracking-tight leading-none text-base text-inherit">
            Student Research Society
          </span>
          <span className="text-[10px] font-mono font-black uppercase tracking-widest text-orange-505 dark:text-orange-400 mt-0.5 animate-pulse">
            Gomal Medical College
          </span>
        </div>
      )}
    </div>
  );
}
