export const ROOM_BACKGROUND_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 720 1280">
  <defs>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#09070d"/>
      <stop offset="55%" stop-color="#14101a"/>
      <stop offset="100%" stop-color="#1d111a"/>
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#120d14"/>
      <stop offset="100%" stop-color="#070508"/>
    </linearGradient>
    <radialGradient id="ambientPool" cx="50%" cy="38%" r="52%">
      <stop offset="0%" stop-color="#4b2a63" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#5c1a2b" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#07060a" stop-opacity="0"/>
    </radialGradient>
    <pattern id="damask" width="48" height="72" patternUnits="userSpaceOnUse">
      <path d="M24 6 C30 16, 38 22, 24 36 C10 22, 18 16, 24 6 Z M24 40 C29 48, 34 54, 24 66 C14 54, 19 48, 24 40 Z" fill="#2a1838" fill-opacity="0.14"/>
    </pattern>
  </defs>
  <rect width="720" height="900" fill="url(#wallGrad)"/>
  <rect width="720" height="900" fill="url(#damask)"/>
  <rect width="720" height="900" fill="url(#ambientPool)"/>

  <!-- Gothic wainscot paneling -->
  <rect x="0" y="760" width="720" height="12" fill="#221726"/>
  <rect x="0" y="772" width="720" height="128" fill="#100c14"/>
  <g stroke="#26192c" stroke-width="2" fill="none" opacity="0.65">
    <rect x="24" y="790" width="120" height="92" rx="3"/>
    <rect x="164" y="790" width="120" height="92" rx="3"/>
    <rect x="304" y="790" width="112" height="92" rx="3"/>
    <rect x="436" y="790" width="120" height="92" rx="3"/>
    <rect x="576" y="790" width="120" height="92" rx="3"/>
  </g>

  <!-- Floorboards -->
  <rect x="0" y="900" width="720" height="380" fill="url(#floorGrad)"/>
  <g stroke="#241926" stroke-width="2" opacity="0.55">
    <line x1="0" y1="900" x2="720" y2="900"/>
    <line x1="120" y1="900" x2="20" y2="1280"/>
    <line x1="240" y1="900" x2="170" y2="1280"/>
    <line x1="360" y1="900" x2="360" y2="1280"/>
    <line x1="480" y1="900" x2="550" y2="1280"/>
    <line x1="600" y1="900" x2="700" y2="1280"/>
    <line x1="0" y1="985" x2="720" y2="985" stroke-opacity="0.35"/>
    <line x1="0" y1="1095" x2="720" y2="1095" stroke-opacity="0.35"/>
    <line x1="0" y1="1210" x2="720" y2="1210" stroke-opacity="0.35"/>
  </g>

  <!-- Burgundy rug -->
  <polygon points="150,955 570,955 645,1230 75,1230" fill="#2a0d16" fill-opacity="0.72" stroke="#5c1a2b" stroke-width="2"/>
  <polygon points="180,975 540,975 602,1205 118,1205" fill="none" stroke="#7a2236" stroke-width="1.5" stroke-opacity="0.5"/>
</svg>`;

export const WINDOW_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="380" viewBox="0 0 220 380">
  <defs>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#192136"/>
      <stop offset="60%" stop-color="#121626"/>
      <stop offset="100%" stop-color="#0a0c14"/>
    </linearGradient>
    <radialGradient id="moon" cx="62%" cy="24%" r="45%">
      <stop offset="0%" stop-color="#c9d3ea" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#121626" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <path d="M22 360 L22 135 Q22 25 110 14 Q198 25 198 135 L198 360 Z" fill="#17121e" stroke="#362844" stroke-width="4"/>
  <path d="M34 350 L34 140 Q34 40 110 30 Q186 40 186 140 L186 350 Z" fill="url(#glass)"/>
  <path d="M34 350 L34 140 Q34 40 110 30 Q186 40 186 140 L186 350 Z" fill="url(#moon)"/>
  <circle cx="145" cy="96" r="18" fill="#d9e0f2" fill-opacity="0.22"/>
  <line x1="110" y1="30" x2="110" y2="350" stroke="#1e1726" stroke-width="5"/>
  <line x1="34" y1="165" x2="186" y2="165" stroke="#1e1726" stroke-width="4"/>
  <line x1="34" y1="260" x2="186" y2="260" stroke="#1e1726" stroke-width="4"/>
  <rect x="12" y="352" width="196" height="14" rx="2" fill="#231a2b"/>
</svg>`;

export const CLOCK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="140" viewBox="0 0 120 140">
  <rect x="18" y="10" width="84" height="120" rx="40" fill="#1a121b" stroke="#473348" stroke-width="3"/>
  <circle cx="60" cy="54" r="32" fill="#120e15" stroke="#8f7556" stroke-width="2.5"/>
  <circle cx="60" cy="54" r="27" fill="none" stroke="#382b3a" stroke-width="1"/>
  <g stroke="#cfc2b4" stroke-width="1.5" stroke-linecap="round">
    <line x1="60" y1="29" x2="60" y2="33"/>
    <line x1="60" y1="75" x2="60" y2="79"/>
    <line x1="35" y1="54" x2="39" y2="54"/>
    <line x1="81" y1="54" x2="85" y2="54"/>
  </g>
  <!-- Stopped at 3:33 -->
  <line x1="60" y1="54" x2="77" y2="59" stroke="#e8e0d8" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="60" y1="54" x2="53" y2="74" stroke="#e8b86a" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="60" cy="54" r="3" fill="#e8b86a"/>
  <line x1="60" y1="88" x2="60" y2="114" stroke="#7a6246" stroke-width="2"/>
  <circle cx="60" cy="117" r="6" fill="#8f7556"/>
</svg>`;

export const MIRROR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="170" height="240" viewBox="0 0 170 240">
  <defs>
    <linearGradient id="mirrorGlass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#292536"/>
      <stop offset="50%" stop-color="#171421"/>
      <stop offset="100%" stop-color="#0d0b12"/>
    </linearGradient>
  </defs>
  <ellipse cx="85" cy="120" rx="70" ry="104" fill="#1e1622" stroke="#664f61" stroke-width="4"/>
  <ellipse cx="85" cy="120" rx="60" ry="93" fill="url(#mirrorGlass)" stroke="#3e2c40" stroke-width="2"/>
  <path d="M52 64 L96 42 M48 84 L108 54" stroke="#e8e0d8" stroke-opacity="0.14" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="85" cy="124" rx="28" ry="44" fill="#09070d" fill-opacity="0.45"/>
</svg>`;

export const BOOKSHELF_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="190" height="470" viewBox="0 0 190 470">
  <rect x="8" y="8" width="174" height="454" rx="4" fill="#161019" stroke="#302136" stroke-width="3"/>
  <rect x="18" y="18" width="154" height="100" fill="#0d0910"/>
  <rect x="18" y="128" width="154" height="100" fill="#0d0910"/>
  <rect x="18" y="238" width="154" height="100" fill="#0d0910"/>
  <rect x="18" y="348" width="154" height="100" fill="#0d0910"/>
  <!-- Books row 1 -->
  <rect x="24" y="36" width="16" height="82" fill="#3b1522"/>
  <rect x="42" y="42" width="14" height="76" fill="#23192d"/>
  <rect x="58" y="32" width="18" height="86" fill="#4f1c2b"/>
  <rect x="78" y="46" width="14" height="72" fill="#292336"/>
  <rect x="112" y="38" width="16" height="80" fill="#3a283f"/>
  <rect x="130" y="44" width="15" height="74" fill="#5c1a2b"/>
  <!-- Books row 2 -->
  <rect x="26" y="142" width="18" height="86" fill="#241c2c"/>
  <rect x="46" y="150" width="14" height="78" fill="#541929"/>
  <rect x="64" y="146" width="16" height="82" fill="#2c2338"/>
  <rect x="122" y="154" width="16" height="74" fill="#3c1824"/>
  <rect x="140" y="144" width="18" height="84" fill="#2a1838"/>
  <!-- Books row 3 -->
  <rect x="30" y="254" width="15" height="84" fill="#441827"/>
  <rect x="48" y="260" width="18" height="78" fill="#241c2e"/>
  <rect x="68" y="250" width="14" height="88" fill="#382545"/>
  <rect x="106" y="266" width="22" height="72" fill="#1e1928"/>
  <rect x="132" y="256" width="16" height="82" fill="#5c1a2b"/>
  <!-- Row 4 -->
  <rect x="24" y="370" width="20" height="78" fill="#2b1b33"/>
  <rect x="46" y="376" width="16" height="72" fill="#4a1a28"/>
  <rect x="128" y="366" width="18" height="82" fill="#251d2e"/>
</svg>`;

export const DOOR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="520" viewBox="0 0 160 520">
  <rect x="6" y="8" width="148" height="506" rx="4" fill="#1b141d" stroke="#36283c" stroke-width="3"/>
  <rect x="16" y="18" width="128" height="492" fill="#140e17" stroke="#2d2033" stroke-width="2"/>
  <rect x="28" y="38" width="104" height="170" rx="3" fill="#19121e" stroke="#312438" stroke-width="2"/>
  <rect x="28" y="232" width="104" height="240" rx="3" fill="#19121e" stroke="#312438" stroke-width="2"/>
  <!-- Brass handle, intentionally no keyhole -->
  <circle cx="38" cy="264" r="7" fill="#a88652" stroke="#5e4727" stroke-width="1.5"/>
  <rect x="34" y="274" width="8" height="18" rx="2" fill="#2a2130"/>
</svg>`;

export const DESK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="160" viewBox="0 0 260 160">
  <rect x="12" y="54" width="236" height="22" rx="3" fill="#211724" stroke="#3d2c42" stroke-width="2"/>
  <rect x="24" y="76" width="22" height="76" fill="#17101a"/>
  <rect x="214" y="76" width="22" height="76" fill="#17101a"/>
  <rect x="46" y="76" width="168" height="36" fill="#1b1320" stroke="#332438" stroke-width="1.5"/>
  <!-- Letters -->
  <polygon points="74,40 132,36 138,54 78,56" fill="#d8cfc4" stroke="#8f8796" stroke-width="1"/>
  <polyline points="74,40 106,49 132,36" fill="none" stroke="#8f8796" stroke-width="1"/>
  <circle cx="106" cy="49" r="3.5" fill="#7a2236"/>
  <polygon points="118,44 176,48 172,58 114,56" fill="#cfc5b8" stroke="#8f8796" stroke-width="1"/>
  <!-- Inkwell -->
  <rect x="190" y="36" width="18" height="18" rx="3" fill="#2a1838" stroke="#8f8796" stroke-width="1"/>
  <line x1="199" y1="36" x2="214" y2="14" stroke="#e8e0d8" stroke-width="2" stroke-linecap="round"/>
</svg>`;

export const CANDLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="84" height="120" viewBox="0 0 84 120">
  <rect x="34" y="42" width="16" height="44" rx="2" fill="#dcd2c6"/>
  <path d="M34 48 Q38 56 36 64" stroke="#b5aa9d" stroke-width="2" fill="none"/>
  <ellipse cx="42" cy="88" rx="20" ry="6" fill="#8f7556"/>
  <rect x="39" y="88" width="6" height="18" fill="#735c42"/>
  <ellipse cx="42" cy="108" rx="24" ry="7" fill="#5e4b36"/>
  <!-- Wick -->
  <line x1="42" y1="36" x2="42" y2="42" stroke="#221d24" stroke-width="2"/>
  <!-- Flame -->
  <path d="M42 18 Q50 28 42 38 Q34 28 42 18 Z" fill="#e8b86a"/>
  <path d="M42 24 Q46 30 42 37 Q38 30 42 24 Z" fill="#fff2cc"/>
</svg>`;

export const PHOTOGRAPH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="130" height="120" viewBox="0 0 130 120">
  <rect x="18" y="74" width="94" height="14" rx="2" fill="#211724" stroke="#3c2b40" stroke-width="1.5"/>
  <rect x="28" y="88" width="14" height="28" fill="#17101a"/>
  <rect x="88" y="88" width="14" height="28" fill="#17101a"/>
  <!-- Silver frame -->
  <rect x="36" y="14" width="58" height="62" rx="3" fill="#191520" stroke="#9e93a6" stroke-width="3"/>
  <rect x="44" y="22" width="42" height="46" fill="#2b242a"/>
  <ellipse cx="65" cy="40" rx="9" ry="11" fill="#141016"/>
  <path d="M48 68 Q65 50 82 68" fill="#141016"/>
  <!-- Scratch lines over face -->
  <path d="M56 35 L74 44 M57 44 L73 34" stroke="#7a2236" stroke-width="1.5" stroke-opacity="0.75"/>
</svg>`;

export const CHARACTER_PLACEHOLDER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="760" viewBox="0 0 320 760">
  <defs>
    <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c9bdc4"/>
      <stop offset="100%" stop-color="#9e919b"/>
    </linearGradient>
    <linearGradient id="shirt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#141118"/>
      <stop offset="100%" stop-color="#08070b"/>
    </linearGradient>
  </defs>
  <!-- Shoulders & all-black shirt -->
  <path d="M26 756 L42 350 Q62 292 122 276 L198 276 Q258 292 278 350 L294 756 Z" fill="url(#shirt)" stroke="#231c2a" stroke-width="2"/>
  <!-- Neck & open collar V -->
  <path d="M134 218 L186 218 L194 318 L160 368 L126 318 Z" fill="url(#skin)"/>
  <polygon points="122,276 160,368 130,342 104,296" fill="#191420" stroke="#2c2234" stroke-width="1.5"/>
  <polygon points="198,276 160,368 190,342 216,296" fill="#191420" stroke="#2c2234" stroke-width="1.5"/>
  <!-- Thin black cord + seashell pendant -->
  <path d="M133 272 Q160 344 187 272" fill="none" stroke="#0c0a0f" stroke-width="2.5"/>
  <path d="M160 326 C151 326 146 334 149 343 C151 348 155 351 160 351 C165 351 169 348 171 343 C174 334 169 326 160 326 Z" fill="#dcd2c8" stroke="#6f6573" stroke-width="1.2"/>
  <path d="M160 327 L160 350 M155 329 L157 349 M165 329 L163 349" stroke="#8f8796" stroke-width="0.9"/>

  <!-- Head & jawline -->
  <path d="M112 120 Q112 68 160 66 Q208 68 208 120 L204 180 Q196 226 160 236 Q124 226 116 180 Z" fill="url(#skin)"/>
  <!-- Small earring -->
  <circle cx="209" cy="176" r="2.6" fill="#cfc2b4"/>

  <!-- Dark tousled hair -->
  <path d="M98 158 Q90 88 122 54 Q160 34 198 54 Q230 88 222 158 Q214 128 202 114 Q188 148 168 134 Q152 152 132 130 Q114 146 106 120 Z" fill="#0e0b12"/>
  <path d="M112 96 Q142 78 156 144 M156 82 Q178 96 188 148 M188 84 Q212 104 206 146" fill="none" stroke="#1d1724" stroke-width="3" stroke-linecap="round"/>

  <!-- Half-lidded dark burgundy eyes -->
  <g>
    <path d="M126 154 Q138 148 150 155 Q138 160 126 154 Z" fill="#18111a"/>
    <circle cx="139" cy="155" r="3.6" fill="#5c1a2b"/>
    <circle cx="140" cy="154" r="1.1" fill="#e8e0d8" fill-opacity="0.8"/>
    <path d="M170 155 Q182 148 194 154 Q182 160 170 155 Z" fill="#18111a"/>
    <circle cx="181" cy="155" r="3.6" fill="#5c1a2b"/>
    <circle cx="182" cy="154" r="1.1" fill="#e8e0d8" fill-opacity="0.8"/>
  </g>
  <!-- Calm enigmatic smile -->
  <path d="M146 198 Q160 205 174 196" fill="none" stroke="#4f3942" stroke-width="2" stroke-linecap="round"/>
</svg>`;
