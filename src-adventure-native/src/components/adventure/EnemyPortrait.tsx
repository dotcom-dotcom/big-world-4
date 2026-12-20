import { useId, type ReactElement } from 'react';

export function EnemyPortrait({ id }: { id: string }): ReactElement {
  const uid = useId().replace(/:/g, '');
  const kind = id.replace('emberwood-', '');
  const fire = kind === 'ember-wisp' || kind === 'cinder-imp';
  const stag = kind === 'hollow-stag';
  const tree = kind === 'ashen-treant' || kind === 'warden';
  const brute = kind === 'mosshide-brute';
  const thorn = kind === 'thorn-stalker';
  const boss = kind === 'ashen-treant';
  const base = fire ? '#a63826' : '#344b35';
  const glow = fire ? '#ffae48' : '#b7ee85';
  const ink = '#101821';
  const grad = 'url(#'+uid+'body)';
  const halo = 'url(#'+uid+'halo)';
  return <svg className="adv-enemy-art" viewBox="0 0 440 300" role="img" aria-label={kind.replace(/-/g, ' ')}>
    <defs>
      <linearGradient id={uid+'body'} x1="0" y1="0" x2=".8" y2="1"><stop stopColor={glow}/><stop offset=".38" stopColor={base}/><stop offset="1" stopColor="#17202a"/></linearGradient>
      <radialGradient id={uid+'halo'}><stop stopColor={glow} stopOpacity=".45"/><stop offset="1" stopColor={glow} stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="220" cy="153" rx="180" ry="140" fill={halo}/>
    <ellipse cx="220" cy="273" rx="125" ry="16" fill="#090d16" opacity=".6"/>
    <g className="adv-enemy-art__body" stroke={ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {kind === 'ember-wisp' ? <>
        <path d="M220 25 Q245 72 275 82 Q308 115 291 166 Q320 208 270 242 Q220 269 167 239 Q123 214 150 164 Q135 121 172 88 Q198 69 199 40 Q211 58 220 25Z" fill={grad}/>
        <path d="M222 83 Q250 127 268 151 Q283 204 247 226 Q220 243 191 220 Q164 198 180 162 Q195 135 222 83Z" fill="#ffb749" stroke="#e76531"/>
        <path d="M181 160l28 11-10 13-18-9zm78 0-28 11 10 13 18-9z" fill="#fff6bd"/>
        <path d="M203 202 Q220 214 237 202" fill="none"/>
      </> : stag ? <>
        <path d="M185 116 Q160 83 150 36 L137 16 143 63 117 43 126 79 103 68 121 101 171 137 M254 116 Q279 83 289 36 L302 16 296 63 322 43 313 79 336 68 318 101 268 137" fill="none" stroke="#b6a783" strokeWidth="9"/>
        <path d="M151 245l13-70 38-23 52 0 31 27 13 66-20 0-20-46-12 48h-21l-8-42-17 42h-22l6-55-15 55z" fill={grad}/>
        <path d="M178 91l42-19 42 19-8 52-34 38-34-38z" fill={grad}/>
        <path d="M188 116l24 8-14 8zm64 0-24 8 14 8z" fill={glow}/>
        <path d="M210 151l10 7 10-7" fill="none"/>
      </> : <>
        {tree && <path d="M169 101l-36-38-28-8 24 24-30-6 35 22 24 30m112-24 36-38 28-8-24 24 30-6-35 22-24 30M198 80l-15-47-19-15 13 30-24-8 30 29m57 11 15-47 19-15-13 30 24-8-30 29" fill={base} stroke="#65815b" strokeWidth="8"/>}
        <path d="M165 150 Q128 143 112 175 L93 223 118 240 149 205 168 189 174 239 154 264 197 265 218 225 239 265 282 264 262 239 268 189 287 205 318 240 343 223 324 175 Q308 143 275 150Z" fill={grad}/>
        <path d="M164 107 Q170 74 220 69 Q270 74 276 107 L267 153 240 177 200 177 173 153Z" fill={grad}/>
        {fire && <path d="M170 107l-20-39 38 20 10-44 22 32 22-32 10 44 38-20-20 39" fill="#c84c2d" stroke="#ffb35e"/>}
        {thorn && <path d="M163 115l-28-27 33 5-8-31 27 22 9-32 22 28 22-28 9 32 27-22-8 31 33-5-28 27" fill="#527547"/>}
        <path d="M178 119l31 10-12 10-17-5zm84 0-31 10 12 10 17-5z" fill={glow} stroke="#f6e3a2" strokeWidth="2"/>
        <path d="M201 153l19 8 19-8" fill="none" stroke={glow}/>
        <path d="M184 181l36 18 36-18-13 34-23 13-23-13z" fill="#192c2a" stroke="#718264"/>
        <path d="M110 207l-17 16 25 17 12-18m200-15 13 16-25 17-12-18" fill={glow} opacity=".7"/>
        {brute && <path d="M145 149l-27-8 8 24-23 4 27 17 31-22m134-15 27-8-8 24 23 4-27 17-31-22" fill="#66845a"/>}
        {boss && <path d="M176 93l-12-25 31 13 25-26 25 26 31-13-12 25-44-8z" fill="#a17b48" stroke="#e6bc70"/>}
      </>}
    </g>
    {Array.from({length:12},(_,i)=><circle key={i} cx={65+(i*71)%310} cy={45+(i*43)%190} r={2+i%3} fill={glow} opacity=".65"/>)}
  </svg>;
}
