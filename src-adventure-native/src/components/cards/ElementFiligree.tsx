import { useId } from 'react';
import type { ElementType, RarityType } from '../../types/card.ts';

const tiers: Record<RarityType, number> = { common: 0, rare: 1, epic: 2, legendary: 3, mythic: 4 };
const colors: Record<ElementType, [string, string, string, string]> = {
  noel: ['#173a32', '#b52b45', '#f2c35c', '#fff7df'],
  fire: ['#30100b', '#e8491b', '#ff9a36', '#fff0ae'],
  water: ['#082b49', '#147caf', '#4bd8f4', '#e4ffff'],
  nature: ['#153923', '#38864a', '#8bd34e', '#e2ffc1'],
  lightning: ['#221d59', '#665cff', '#83d9ff', '#f4ffff'],
  earth: ['#332318', '#8c5e37', '#d7a466', '#ffe0a9'],
  light: ['#5d3c16', '#d39c34', '#ffe17a', '#fffde5'],
  dark: ['#160d2a', '#4d2a78', '#9d65db', '#e7c9ff'],
};

/** Bold elemental overlays designed to read clearly at small card-art sizes. */
export function ElementFiligree({ element, rarity }: { element: ElementType; rarity: RarityType }) {
  const id = useId().replace(/:/g, '');
  const tier = tiers[rarity];
  const [dark, mid, bright, pale] = colors[element];
  const strength = 0.52 + tier * 0.09;
  return (
    <span className="element-filigree" data-element={element} data-rarity={rarity} aria-hidden="true" style={{ position: "absolute", inset: 0, display: "block", overflow: "hidden", pointerEvents: "none", zIndex: 3, opacity: 0.58 }}>
      <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" style={{ display: "block", width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id={id + '-wash'} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={mid} stopOpacity=".52" /><stop offset=".55" stopColor={dark} stopOpacity=".04" /><stop offset="1" stopColor={bright} stopOpacity=".38" />
          </linearGradient>
          <linearGradient id={id + '-body'} x1="0" y1="1" x2=".75" y2="0">
            <stop stopColor={dark} /><stop offset=".52" stopColor={mid} /><stop offset="1" stopColor={pale} />
          </linearGradient>
          <radialGradient id={id + '-aura'}><stop stopColor={bright} stopOpacity=".6" /><stop offset="1" stopColor={bright} stopOpacity="0" /></radialGradient>
          <filter id={id + '-glow'} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7" /></filter>
        </defs>
        <rect width="600" height="360" fill={'url(#' + id + '-wash)'} opacity={0.18 + tier * 0.035} />

        {element === 'noel' && <g opacity={strength}>
          <path d="M0 18 Q75 65 145 15 T290 18 T435 15 T600 18" fill="none" stroke={bright} strokeWidth="8"/>
          {[65,155,250,350,445,535].map((x,i) => <g key={x} transform={`translate(${x} ${i%2 ? 34 : 25})`}>
            <path d="M0 0V18" stroke={pale} strokeWidth="3"/>
            <circle cy="27" r="12" fill={i%2 ? mid : bright} stroke={pale} strokeWidth="2"/>
          </g>)}
          {tier >= 2 && <path d="M0 320 Q65 285 120 325 T250 320 T390 325 T520 320 T600 315 V360 H0Z" fill={pale} opacity=".6"/>}
        </g>}
        {element === 'fire' && <>
          <ellipse cx="300" cy="328" rx="280" ry="118" fill={'url(#' + id + '-aura)'} />
          <g className="element-filigree__flame" opacity={strength}>
            <path d="M-18 360 C18 304 64 315 92 247 C108 288 137 283 151 230 C167 174 130 143 174 75 C184 145 229 167 222 222 C267 171 260 91 307 18 C354 100 361 174 333 235 C381 209 416 168 405 116 C482 185 497 274 433 360Z" fill={'url(#' + id + '-body)'} stroke={bright} strokeWidth="7"/>
            <path d="M145 360 C180 303 203 283 205 237 C230 272 258 265 273 224 C289 185 274 145 303 105 C344 166 342 223 319 271 C369 249 390 214 390 187 C445 246 425 318 390 360Z" fill={dark} opacity=".82" stroke={pale} strokeWidth="3"/>
            <path d="M230 350 C240 315 270 298 271 270 C292 292 307 277 306 250 C338 287 333 327 306 350Z" fill={pale}/>
            <path d="M18 292 Q92 254 126 276 M444 275 Q500 239 580 268" fill="none" stroke={pale} strokeWidth="7" strokeLinecap="round"/>
          </g>
          <g className="element-filigree__embers" fill={pale}><circle cx="92" cy="128" r="5"/><circle cx="470" cy="105" r="7"/><circle cx="520" cy="205" r="4"/><circle cx="130" cy="205" r="3"/></g>
        </>}

        {element === 'water' && <>
          <ellipse cx="320" cy="288" rx="340" ry="115" fill={'url(#' + id + '-aura)'} />
          <g className="element-filigree__wave" opacity={strength}>
            <path d="M-35 270 C38 209 105 194 166 232 C222 267 253 290 312 245 C375 193 400 116 468 138 C526 155 539 213 638 165 L638 390 L-35 390Z" fill={'url(#' + id + '-body)'} stroke={pale} strokeWidth="6"/>
            <path d="M-30 302 C59 249 120 247 184 282 C251 319 306 329 371 280 C448 222 503 220 630 250" fill="none" stroke={bright} strokeWidth="15" strokeLinecap="round"/>
            <path d="M-25 323 C73 286 128 291 201 322 C286 359 359 342 423 307 C492 270 551 280 625 299" fill="none" stroke={pale} strokeWidth="4" strokeLinecap="round"/>
            <path d="M22 218 Q100 154 169 192 M390 116 Q454 72 511 112" fill="none" stroke={pale} strokeWidth="6" strokeLinecap="round"/>
          </g>
          {[[90,110,13],[177,75,8],[475,78,12],[532,197,7],[355,58,6]].map(([x,y,r],i) => <g key={i} className="element-filigree__bubble"><circle cx={x} cy={y} r={r} fill={bright} opacity=".72"/><circle cx={x-3} cy={y-4} r={r*.28} fill="#fff"/></g>)}
        </>}

        {element === 'dark' && <>
          <ellipse cx="330" cy="190" rx="320" ry="220" fill={'url(#' + id + '-aura)'} opacity=".72"/>
          <g className="element-filigree__shadow" opacity={strength}>
            <path d="M-30 0 C75 42 73 103 35 152 C-3 204 44 252 119 265 C40 302 3 346 -30 380Z" fill={dark} stroke={mid} strokeWidth="6"/>
            <path d="M630 -20 C507 40 519 105 559 155 C606 212 554 266 483 278 C557 310 594 345 630 390Z" fill={dark} stroke={mid} strokeWidth="6"/>
            <path d="M76 360 C153 293 144 249 118 217 C209 235 254 302 227 360 M525 360 C433 294 444 247 478 211 C391 240 359 300 384 360" fill="none" stroke={bright} strokeWidth="17" strokeLinecap="round"/>
            <path d="M180 45 C276 -4 403 51 409 145 C415 223 332 263 264 229 C215 204 220 145 270 123 C304 109 340 128 338 159" fill="none" stroke={pale} strokeWidth="7" opacity=".84"/>
            <path d="M205 72 C280 28 371 69 372 139" fill="none" stroke={bright} strokeWidth="18" opacity=".5" filter={'url(#' + id + '-glow)'}/>
          </g>
        </>}

        {element === 'lightning' && <>
          <ellipse cx="318" cy="180" rx="290" ry="180" fill={'url(#' + id + '-aura)'} opacity=".8"/>
          <g className="element-filigree__bolt" opacity={strength}>
            <path d="M390 -28 L273 135 L344 139 L142 393 L213 216 L137 224 L286 39 L253 38Z" fill={mid} stroke={bright} strokeWidth="13" strokeLinejoin="bevel"/>
            <path d="M375 -6 L292 124 L361 119 L175 350 L240 202 L170 205 L296 53Z" fill={pale} opacity=".94"/>
            <path d="M272 139 L222 116 L189 64 M346 145 L432 123 L478 74 M214 216 L92 244 L45 300" fill="none" stroke={pale} strokeWidth="9" strokeLinecap="square" strokeLinejoin="bevel"/>
          </g>
          {tier >= 2 && <path className="element-filigree__bolt" d="M85 -12 L150 104 L111 118 L225 254" fill="none" stroke={pale} strokeWidth="9" opacity=".9"/>}
        </>}

        {element === 'light' && <>
          <ellipse cx="300" cy="178" rx="250" ry="210" fill={'url(#' + id + '-aura)'}/>
          <g className="element-filigree__rays" opacity={0.34 + tier * 0.11}>
            {Array.from({length:11},(_,i) => <path key={i} d="M300 175 L280 0 L320 0Z" fill={bright} transform={'rotate(' + (i*32.7) + ' 300 175)'}/>)}
          </g>
          <g className="element-filigree__halo" opacity={strength}>
            <circle cx="300" cy="180" r="126" fill="none" stroke={bright} strokeWidth="13"/>
            <circle cx="300" cy="180" r="102" fill="none" stroke={pale} strokeWidth="4" strokeDasharray="8 12"/>
            <circle cx="300" cy="180" r="65" fill={mid} opacity=".35" stroke={pale} strokeWidth="5"/>
            <path d="M300 77 L321 151 L395 180 L321 205 L300 282 L278 205 L205 180 L278 151Z" fill={pale} opacity=".78"/>
            <path d="M24 320 Q170 235 300 302 Q430 235 576 320" fill="none" stroke={pale} strokeWidth="7"/>
          </g>
        </>}

        {element === 'earth' && <>
          <ellipse cx="300" cy="330" rx="330" ry="120" fill={'url(#' + id + '-aura)'}/>
          <g className="element-filigree__rock" opacity={strength}>
            <path d="M-25 360 L18 238 L111 194 L185 236 L242 183 L310 253 L370 204 L465 226 L538 185 L625 278 L625 390 L-25 390Z" fill={dark} stroke={bright} strokeWidth="8" strokeLinejoin="bevel"/>
            <path d="M18 238 L111 194 L185 236 L137 288 L52 301Z M242 183 L310 253 L264 319 L185 236Z M370 204 L465 226 L433 294 L350 294Z M538 185 L625 278 L535 315 L465 226Z" fill={mid} stroke={pale} strokeWidth="4"/>
            <path d="M137 288 L185 236 L264 319 L209 365Z M350 294 L433 294 L535 315 L485 370 L390 355Z" fill={bright} opacity=".48"/>
            <path d="M111 194 L137 288 L90 340 M242 183 L209 365 M465 226 L485 370 M370 204 L350 294" fill="none" stroke={pale} strokeWidth="6" strokeLinejoin="bevel"/>
          </g>
        </>}

        {element === 'nature' && <>
          <ellipse cx="295" cy="255" rx="330" ry="160" fill={'url(#' + id + '-aura)'}/>
          <g className="element-filigree__vine" opacity={strength}>
            <path d="M-15 365 C73 316 80 263 146 230 C208 200 229 162 248 110 C267 63 322 48 369 -18" fill="none" stroke={dark} strokeWidth="27" strokeLinecap="round"/>
            <path d="M-15 365 C73 316 80 263 146 230 C208 200 229 162 248 110 C267 63 322 48 369 -18" fill="none" stroke={bright} strokeWidth="11" strokeLinecap="round"/>
            <path d="M91 285 C49 238 47 200 75 164 C127 188 136 235 91 285Z M147 231 C118 177 135 135 180 119 C207 173 187 213 147 231Z M228 145 C202 93 220 53 266 39 C290 89 270 129 228 145Z M297 77 C294 27 329 -5 371 1 C379 47 347 78 297 77Z" fill={mid} stroke={pale} strokeWidth="5" strokeLinejoin="round"/>
            <path d="M91 285 L75 174 M147 231 L174 127 M228 145 L259 47 M297 77 L362 8" fill="none" stroke={pale} strokeWidth="4"/>
            <path d="M93 286 C144 277 166 293 176 329 M178 213 C222 220 245 247 250 282 M250 113 C291 121 313 147 321 181" fill="none" stroke={dark} strokeWidth="8" strokeLinecap="round"/>
          </g>
          {tier >= 2 && <g className="element-filigree__leaf" fill={bright} stroke={pale} strokeWidth="4">
            <path d="M410 280 C365 238 372 197 423 175 C453 224 445 258 410 280Z"/>
            <path d="M484 324 C447 276 459 240 512 227 C534 270 523 307 484 324Z"/>
            <path d="M26 116 C5 70 25 37 72 35 C84 78 62 106 26 116Z"/>
          </g>}
        </>}

        {tier >= 1 && <rect x="9" y="9" width="582" height="342" rx="18" fill="none" stroke={bright} strokeWidth={tier >= 3 ? 7 : 4} opacity={0.38 + tier * 0.1}/>}
        {tier >= 2 && <g className="element-filigree__sigil" fill="none" stroke={pale} opacity={0.5 + tier * 0.1}>
          <path d="M300 17 L318 37 L300 57 L282 37Z M300 303 L318 323 L300 343 L282 323Z" strokeWidth="4"/>
          <path d="M18 180 H45 M555 180 H582" strokeWidth="5" strokeLinecap="round"/>
        </g>}
        {tier >= 3 && <g className="element-filigree__mythic" fill="none" stroke={pale} strokeWidth="3" opacity=".78">
          <path d="M25 48 Q55 18 85 48 M515 48 Q545 18 575 48 M25 312 Q55 342 85 312 M515 312 Q545 342 575 312"/>
          <circle cx="300" cy="180" r="158" strokeDasharray={tier === 4 ? '3 8' : '2 15'}/>
        </g>}
        {tier === 4 && <>
          <path className="element-filigree__mythic-star" d="M300 5 L310 26 L333 29 L316 45 L320 68 L300 56 L280 68 L284 45 L267 29 L290 26Z" fill={pale}/>
          <path className="element-filigree__mythic-star" d="M565 245 L572 260 L590 262 L577 274 L580 292 L565 283 L550 292 L553 274 L540 262 L558 260Z" fill={pale}/>
        </>}
      </svg>
    </span>
  );
}
