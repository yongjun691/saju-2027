import Image from "next/image";
import { byZodiac, signs, type Product } from "@/data/amazonProducts";

const sketches: Record<string, React.ReactNode> = {
  "wood-planter": <>
    <path d="M60 60V29m0 21L39 33m21 14 21-21" stroke="#8bd4ac" strokeWidth="3"/>
    <path fill="#99e2ae" d="M58 44Q29 48 25 21q26-3 33 23M62 40Q59 14 89 13q-2 25-27 27"/>
    <path fill="#59b996" d="M59 33Q42 18 56 5q16 9 3 28M63 53q6-17 36-14-13 19-36 14"/>
    <path d="M37 56h46l-5 27H42Z" fill="#dd9178"/><rect x="32" y="50" width="56" height="10" rx="4" fill="#ffcd97"/>
    <path d="m43 69 9 7 8-7 8 7 9-7"/><path d="M36 85h48" strokeWidth="3"/>
  </>,
  "wood-stand": <>
    <path fill="#ae7354" d="m48 33 21-4 22 50H66Z"/>
    <path fill="#efbf7b" d="M33 71h58v11H33z"/>
    <g transform="rotate(12 56 42)"><rect x="36" y="9" width="40" height="65" rx="7" fill="#26394b" strokeWidth="2"/>
      <path fill="#64af9b" d="m40 53 14-13 8 8 9-14v30H40Z"/><circle cx="50" cy="28" r="6" fill="#ffcb7d"/><path d="M52 14h8"/></g>
    <path d="M27 69h44v11H27z" fill="#f4cb8a"/>
  </>,
  "wood-journal": <g transform="rotate(-10 60 47)">
    <rect x="34" y="12" width="52" height="71" rx="5" fill="#ffe4c5"/>
    <rect x="31" y="9" width="53" height="69" rx="5" fill="#347a6d"/>
    <path d="M39 9v69m16-14 11-41M54 51q-17-4-8-18 12 7 8 18M60 44q4-16 17-13 0 12-17 13M58 56q8-11 17-6-1 8-17 6" fill="#90d7a4"/>
    <path d="M69 78v12l4-4 4 4V78" fill="#eb9787"/></g>,
  "fire-lamp": <>
    <path d="M56 38h8v40h-8z" fill="#bd7359"/><ellipse cx="60" cy="79" rx="23" ry="5" fill="#fbac6a"/>
    <path d="M27 47Q29 8 60 8q31 0 33 39Z" fill="#ed865d"/><ellipse cx="60" cy="47" rx="33" ry="7" fill="#ffdd83"/>
    <path d="M34 37q4-19 22-23m18 36v14"/><circle cx="74" cy="65" r="2" fill="#ffe090"/>
  </>,
  "fire-sun": <>
    <path d="M22 4Q32 40 60 42Q88 40 98 4" strokeWidth="2"/>
    {Array.from({length:12},(_,i)=><path key={i} fill="#ffa260" d="M56 44 60 32 64 44" transform={"rotate("+i*30+" 60 58)"}/>)}
    <circle cx="60" cy="58" r="15" fill="#f6b45d"/><circle cx="60" cy="58" r="10" fill="#ffe094"/>
  </>,
  "fire-candles": <>{[[33,47],[59,24],[86,38]].map(([x,y])=><g key={x}>
    <rect x={x-12} y={y} width="24" height={82-y} rx="5" fill="#eca16c"/>
    <ellipse cx={x} cy={y} rx="12" ry="4" fill="#ffdfaa"/>
    <path transform={"translate("+x+" "+y+")"} d="M0-2q-9-2 1-16 9 14-1 16Z" fill="#ffe798"/>
  </g>)}</>,
  "earth-mug": <>
    <path d="M75 42q28-7 21 13-4 13-21 12" strokeWidth="6"/><path d="M30 32h51l-4 40q-1 10-22 10T34 72Z" fill="#cc8963"/>
    <ellipse cx="55.5" cy="32" rx="25.5" ry="7" fill="#734339"/>
    <path d="M48 21q-8-6 0-13m11 13q-7-6 0-15m10 15q-6-4 0-11M33 58q20 10 46 0"/>
    <path d="M42 48h1m20 1h1M50 70h1m20-2h1m-19-15h1" strokeWidth="3"/>
  </>,
  "earth-tray": <>
    <ellipse cx="60" cy="60" rx="45" ry="20" fill="#b37b60"/><ellipse cx="60" cy="53" rx="45" ry="19" fill="#dfab88"/>
    <ellipse cx="60" cy="53" rx="36" ry="12" fill="#a8695a"/>
    <circle cx="48" cy="43" r="11" strokeWidth="3"/><path d="m40 30 6-7 8 5-4 6Z" fill="#b2e3df"/>
    <circle cx="71" cy="51" r="8" strokeWidth="3"/>
  </>,
  "earth-coasters": <>{[64,56,48,40].map(y=><ellipse key={y} cx="60" cy={y} rx="38" ry="17" fill="#c67755"/>)}
    <ellipse cx="60" cy="40" rx="30" ry="12" fill="#e59770"/><path d="m42 40 18-7 18 7-18 7Z" fill="#f8c88c"/>
  </>,
  "metal-pen": <g transform="rotate(41 60 46)"><rect x="53" y="7" width="14" height="67" rx="5" fill="#9dacc5"/>
    <path d="m53 74 7 15 7-15ZM53 43h14V11H53Z" fill="#dfded6"/>
    <path d="M63 15h8v20M56 50v19" strokeWidth="2.5"/></g>,
  "metal-bookmark": <>{[[-16,-13],[15,14]].map(([x,a])=><g key={a} transform={"translate("+x+" 0) rotate("+a+" 60 46)"}>
    <path d="M48 14h24v66L60 68 48 80Z" fill={a<0?"#a5b0cb":"#d1a452"}/>
    <circle cx="60" cy="26" r="5"/><path d="M60 36v25m-6-15 6 5 6-5"/>
  </g>)}</>,
  "metal-tray": <>
    <path d="M18 31h84l-6 42H23Z" fill="#859ab8"/><path d="M26 37h68l-4 28H30Z" fill="#52657f"/>
    <path d="m41 58 33-16m-27 18 35-16" strokeWidth="3"/><circle cx="42" cy="46" r="6"/>
  </>,
  "water-bottle": <>
    <rect x="48" y="9" width="24" height="16" rx="4" fill="#86c3d3"/>
    <path d="M48 23h24q0 7 7 12v43q0 7-9 7H50q-9 0-9-7V35q7-5 7-12Z" fill="#2d6291"/>
    <path d="M41 61q8-7 19 0t19 0v17H41Z" fill="#569dc8"/><path d="M48 38v16m9-40h7" strokeWidth="3"/>
  </>,
  "water-vase": <>
    <path d="M67 44Q53 14 37 13M67 44Q68 19 83 11"/>
    <path d="M55 25Q33 26 32 8 48 7 55 25M69 29q3-25 22-20-4 16-22 20" fill="#84cdb6"/>
    <path d="M48 35h26q-7 12 6 19 18 13 0 29H41q-13-15 2-29 13-8 5-19Z" fill="#4984ac"/>
    <path d="M36 65q11-9 25 0t26 0M38 73q9-9 23 0t24 0M55 44q2 5-7 13"/>
  </>,
  "water-mask": <>
    <path d="M24 35q33-34 73 0" strokeWidth="5" stroke="#73b7d7"/>
    <path d="M18 40q3-13 42-9 40-4 42 9 5 48-26 32-7-4-16-18-9 14-16 18-31 14-26-32Z" fill="#385785"/>
    <path d="M29 49q8 10 17 0m26 0q10 10 18 0" strokeWidth="2.6"/>
  </>,
  "gift-frame": <>
    <rect x="28" y="11" width="64" height="73" rx="3" fill="#bf8c5d"/>
    <path fill="#49476c" d="M35 19h50v56H35z"/><circle cx="52" cy="35" r="9" fill="#ffd48a"/>
    <path d="m35 67 16-18 10 8 13-14 11 12v20H35Z" fill="#7bb9a1"/>
  </>,
  "gift-notes": <>{["#a07996","#71aca1","#dda17b"].map((fill,i)=><g key={fill} transform={"translate("+(i*15-16)+" 3) rotate("+(i*11-11)+" 60 47)"}>
    <rect x="40" y="12" width="40" height="63" rx="4" fill={fill}/><path d="M46 13v61m7-47h21m-21 5h16"/>
  </g>)}</>,
  "gift-zodiac": <>
    <circle cx="60" cy="21" r="14" strokeWidth="4"/><path d="M60 31v13" strokeWidth="4"/>
    <circle cx="60" cy="62" r="22" fill="#bc715d"/><path d="m60 46 5 10 10 2-8 8 2 10-9-5-9 5 2-10-8-8 10-2Z" fill="#ffdb87"/>
  </>,
};

export function giftArt(product: Product) {
  const animal = signs.find(sign => byZodiac[sign].id === product.id);
  if (animal) return <Image width={94} height={94} alt="" src={"/images/animals/" + animal.toLowerCase() + ".webp"}/>;
  return <svg viewBox="0 0 120 96" width="108" height="86" fill="none" stroke="#ffe2b2" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <ellipse cx="60" cy="85" rx="40" ry="6" fill="#0a1024" stroke="none" opacity=".5"/>
    <path d="m19 23 1 4 4 1-4 1-1 4-1-4-4-1 4-1Zm80 39 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="#ffe2b2" stroke="none"/>
    {sketches[product.id]}
  </svg>;
}
