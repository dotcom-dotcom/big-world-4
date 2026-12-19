// Original vector compositions: distinct silhouettes, not recoloured element icons.
const defs = `<defs>
<radialGradient id="sea" cx="38%" cy="25%" r="85%"><stop stop-color="#237e9b"/><stop offset=".5" stop-color="#10445f"/><stop offset="1" stop-color="#041324"/></radialGradient>
<linearGradient id="ice" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#e3ffff"/><stop offset=".28" stop-color="#6cdae9"/><stop offset=".6" stop-color="#1683a7"/><stop offset="1" stop-color="#07304e"/></linearGradient>
<linearGradient id="deep" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#71d7e5"/><stop offset=".4" stop-color="#167795"/><stop offset="1" stop-color="#09233e"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f1ffff"/><stop offset=".4" stop-color="#83c6d6"/><stop offset=".55" stop-color="#285f7a"/><stop offset="1" stop-color="#b9f7ff"/></linearGradient>
<radialGradient id="abyss"><stop stop-color="#020b19"/><stop offset=".5" stop-color="#08283e"/><stop offset="1" stop-color="#2384a0"/></radialGradient>
</defs>`;
const art: Record<string,string> = {
"water-tidal-ward": `
<!-- A protective shell: concentric, faceted barrier and impact ripples -->
<path d="M30 350 Q90 280 150 325 T280 322 T482 345 L512 420 H0Z" fill="#092d47"/>
<ellipse cx="255" cy="350" rx="207" ry="38" fill="#061a30" stroke="#429eb7" stroke-width="3"/>
<ellipse cx="255" cy="348" rx="165" ry="25" fill="none" stroke="#9eeef2" stroke-width="3"/>
<path d="M70 320 Q78 120 255 55 Q432 120 442 320 Q255 390 70 320Z" fill="url(#deep)" stroke="#b9faff" stroke-width="5"/>
<path d="M96 312 Q105 145 255 83 Q407 145 416 312 Q255 367 96 312Z" fill="#124e69" stroke="#56c9e3" stroke-width="3"/>
<path d="M255 83 L190 160 160 290 255 345 350 290 320 160Z" fill="url(#ice)" opacity=".8"/>
<path d="M255 83V345 M96 312L190 160 255 205 320 160 416 312 M160 290L255 205 350 290" fill="none" stroke="#a4eff4" stroke-width="3"/>
<path d="M255 142L280 205 255 268 230 205Z" fill="#e2ffff" stroke="#4ac4dc" stroke-width="4"/>
<path d="M40 185Q75 145 110 160 M402 160Q440 145 472 185 M35 250Q55 220 82 220 M430 220Q458 220 477 250" fill="none" stroke="#76dbe8" stroke-width="5"/>
<path d="M45 367Q150 390 220 375 M290 378Q385 390 467 360" fill="none" stroke="#75d5e2" stroke-width="3"/>
`,
"water-river-parry": `
<!-- A narrow curved blade intercepting a diagonal stream, not a shield -->
<path d="M0 335Q110 270 215 300T512 180V420H0Z" fill="#0a304b"/>
<path d="M0 360Q130 285 235 315T512 205 M0 385Q130 310 235 340T512 235" fill="none" stroke="#2797b7" stroke-width="8"/>
<path d="M108 335Q210 220 350 65Q328 165 273 240L147 365Z" fill="url(#metal)" stroke="#d5ffff" stroke-width="5"/>
<path d="M125 344Q235 225 350 65L249 255Z" fill="#297a99"/>
<path d="M99 308L174 365 164 380 86 324Z" fill="url(#ice)" stroke="#c3faff" stroke-width="4"/>
<path d="M104 338L130 358 82 407 58 388Z" fill="#164a67" stroke="#81d9e9" stroke-width="4"/>
<path d="M206 220Q100 190 44 100Q105 145 175 150Q230 160 250 195Z" fill="url(#deep)" stroke="#8ae9f4" stroke-width="4"/>
<path d="M238 211Q300 255 404 215Q340 280 253 258L217 235Z" fill="url(#ice)" stroke="#b8faff" stroke-width="4"/>
<path d="M206 190L185 155 M225 185L230 140 M244 200L275 170 M225 240L235 280" stroke="#e1ffff" stroke-width="6" stroke-linecap="round"/>
<path d="M65 115Q140 175 204 182 M265 241Q325 257 375 230" fill="none" stroke="#d1ffff" stroke-width="3"/>
`,
"water-undertow": `
<!-- An oblique whirlpool pulling floating shards into a dark center -->
<path d="M0 280Q100 220 210 265T512 245V420H0Z" fill="#09283e"/>
<ellipse cx="258" cy="259" rx="220" ry="116" fill="url(#abyss)" stroke="#51b7cd" stroke-width="5"/>
<path d="M46 250Q80 150 260 145Q425 145 461 240Q425 186 300 180Q150 175 104 245Q85 290 180 321Q90 310 46 250Z" fill="url(#ice)"/>
<path d="M462 260Q430 370 252 375Q110 370 73 290Q135 350 258 340Q390 330 410 265Q430 215 335 190Q440 205 462 260Z" fill="url(#deep)"/>
<path d="M130 255Q145 190 260 188Q365 190 387 250Q400 310 290 328Q190 340 160 280Q185 315 260 305Q340 300 345 255Q340 220 270 220Q205 220 190 255Q180 280 235 290Q145 285 130 255Z" fill="url(#ice)" opacity=".85"/>
<ellipse cx="267" cy="263" rx="57" ry="31" fill="#020c1b"/>
<path d="M50 190L75 125 102 165 82 205Z M365 130L390 75 415 110 390 150Z M325 350L350 320 370 355 340 380Z" fill="url(#metal)" stroke="#b6f8ff" stroke-width="3"/>
<path d="M30 310Q80 350 135 355 M370 155Q435 170 470 210 M175 130Q260 105 340 135" fill="none" stroke="#a6edf5" stroke-width="4" stroke-linecap="round"/>
`
};
export function waterIllustration(id:string): string | undefined {
 const scene=art[id]; if(!scene) return undefined;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 420">${defs}<rect width="512" height="420" fill="url(#sea)"/>${scene}</svg>`;
 return "data:image/svg+xml,"+encodeURIComponent(svg);
}
