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

export function ChristmasLights({ variant = "section" }: {variant?: "hero" | "section" | "footer"}) {
  return <div aria-hidden="true" className={`${styles.lights} ${styles[variant]}`}/>;
}

export function ChristmasPromo() {
  return (
    <section className={styles.promo} aria-labelledby="winter-promo-title">
      <ChristmasLights variant="hero" />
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

export function ChristmasShelf() {
  return <div className={styles.shelf} aria-hidden="true">
    <Image src={`${artPath}/nutcracker-shelf.webp`} alt="" width={510} height={602}
      sizes="220px" unoptimized />
    <Image src={`${artPath}/plaid-ornament.webp`} alt="" width={530} height={719}
      sizes="220px" unoptimized />
    <ChristmasLights />
  </div>;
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
