import Image from "next/image";
import appTheme from "@/config/theme";
import type { MenuItem } from "@/data/colattaoMenu";
import styles from "./christmas.module.css";

const artPath = "/assets/colattao/menu/christmas";
const drinkArt: Record<string, [string, number, number]> = {
  "The Nutcracker": ["nutcracker", 344, 241],
  "Classic Peppermint Mocha": ["peppermint", 292, 275],
  "Gingerbread Matcha": ["gingerbread", 307, 251],
  "Amaretto Cappuccino": ["amaretto", 320, 235],
};

type Prop = "bow" | "nutcracker-red" | "ornament" | "garland" | "red-trees" | "baubles";

export function ChristmasCorner({ art, placement }: { art: Prop; placement: "left" | "right" | "heroBow" | "heroGarland" | "winterGuard" | "winterOrnament" }) {
  return <Image src={`${artPath}/${art}-cutout.webp`} alt="" aria-hidden="true"
    width={300} height={300} sizes="160px" unoptimized className={`${styles.prop} ${styles[placement]}`} />;
}

const swag = [[4,10],[119,10],[238,10],[356,10],[476,10]];
const bulbRows = swag.slice(0, -1).flatMap(([a], segment) => {
  const [b] = swag[segment+1];
  return [.16,.365,.588,.805].map((t, i) => ({
    x: a+(b-a)*t, y: 10+2*(1-t)*t*33, angle: -10+7*((i+segment)%4),
  }));
});
function HorizontalWire({ id, pattern=false }: { id: string; pattern?: boolean }) {
  return (
    <svg className={styles.topWire} viewBox="0 0 480 54"
      aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop stopColor="#fff0b3" stopOpacity=".82"/><stop offset=".34" stopColor="#ffbe55" stopOpacity=".46"/><stop offset="1" stopColor="#f5a344" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id={`${id}-glass`} cx=".39" cy=".63" r=".65">
          <stop stopColor="#fffef1"/><stop offset=".43" stopColor="#ffe6ae"/><stop offset=".76" stopColor="#f4bd61"/><stop offset="1" stopColor="#aa651d"/>
        </radialGradient>
        <path id={`${id}-cord`} d="M4 10 Q60 43 119 10 Q179 43 238 10 Q297 43 356 10 Q418 43 476 10"/>
      </defs>
      {swag.slice(0, -1).map(([x],index)=><image key={x}
        href={`${artPath}/garland-wire-swag.webp`} x={x-4} y="0"
        width={swag[index+1][0]-x+8} height="43" preserveAspectRatio="none" />)}
      <use href={`#${id}-cord`} fill="none" stroke="#160d0a" strokeWidth="2.7" transform="translate(0 1.3)" opacity=".28" />
      <use href={`#${id}-cord`} fill="none" stroke="#2c291d" strokeWidth="1.42" strokeDasharray="14 5 8 4" />
      <use href={`#${id}-cord`} fill="none" stroke="#9a7850" strokeWidth=".46" strokeDasharray="14 5 8 4" transform="translate(0 -.48)" />
      {swag.map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
        <circle r="2.3" fill="#432c20"/><circle cx="-.45" cy="-.6" r=".79" fill="#d0a36e"/>
      </g>)}
      {bulbRows.map(({x,y,angle},index)=><g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
        <path d="M0 -1v4" stroke="#332721" strokeWidth="1.45"/><rect x="-2" y="1.8" width="4" height="3.3" rx=".7" fill="#47352a"/>
        <g className={pattern ? styles.patternBulb : undefined} style={pattern ? {
          // Match the iteration count to each negative phase offset so every bulb settles at 15s.
          animationDelay: `${-index * .3125}s`, animationIterationCount: 3 + index / 16,
        } : undefined}>
          <ellipse cy="7.9" rx="11" ry="10" fill={`url(#${id}-halo)`}/>
          <path d="M-1.9 4.7Q-2.7 7 0 12.6Q2.7 7 1.9 4.7Z" fill={`url(#${id}-glass)`} stroke="#dc9d4c" strokeWidth=".46"/>
          <path d="M-.9 6L-.7 8.5" stroke="#fffdf1" strokeWidth=".54" strokeLinecap="round"/>
        </g>
      </g>)}
    </svg>
  );
}

export function ChristmasLights({ id, pattern=false }: { id: string; pattern?: boolean }) {
  return <div aria-hidden="true" className={styles.lights} data-light-frame={id} data-pattern={pattern ? "on" : undefined}>
    <span className={styles.leftWire}/><span className={styles.rightWire}/>
    <HorizontalWire id={`${id}-top`} pattern={pattern}/>
  </div>;
}

export function ChristmasPromo() {
  return (
    <section className={styles.promo} aria-labelledby="winter-promo-title">
      <ChristmasLights id="winter-hero" pattern />
      <ChristmasCorner art="bow" placement="heroBow" />
      <ChristmasCorner art="garland" placement="heroGarland" />
      <Image src={appTheme.brand.logoPath} alt={appTheme.brand.displayName}
        width={1024} height={341} preload className={styles.logo} />
      <p className={styles.eyebrow}>Coffee · Community</p>
      <h2 id="winter-promo-title">Baby, it’s cold outside</h2>
      <p className={styles.together}>Come in from the cold.</p>
      <a href="#fall-drinks" className={styles.promoLink}>
        Explore winter drinks <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export function WinterDrinkItem({item}: { item: MenuItem }) {
  const art = drinkArt[item.name];
  return (
    <li className={styles.drink}>
      {art && <Image className={styles.drinkArt} src={`${artPath}/${art[0]}.webp`} alt=""
        width={art[1]} height={art[2]} sizes="114px" unoptimized />}
      <div className={styles.drinkCopy}>
        <h3>{item.name}</h3>
        {item.description && <p>{item.description}</p>}
        {item.price && item.price !== "Ask" && <span>{item.price}</span>}
      </div>
    </li>
  );
}
