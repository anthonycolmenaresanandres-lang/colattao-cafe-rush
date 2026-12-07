"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { winterDrinks, winterMenuHref } from "@/data/colattaoWinter";
import styles from "./FallCollection.module.css";

export default function FallCollection({ onPlay, selected, onSelect, focusPlay }: {
  onPlay: () => void; selected: number; onSelect: (index: number) => void; focusPlay: boolean;
}) {
  const [failed, setFailed] = useState<string[]>([]);
  const playRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (focusPlay) playRef.current?.focus({ preventScroll: true }); }, [focusPlay]);
  const drink = winterDrinks[selected] ?? winterDrinks[0];

  return (
    <main className={styles.collection}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Colattao Coffee House home">
          <Image src="/assets/colattao/collection/colattao-wordmark.webp" alt="Colattao Coffee House" width={341} height={180} loading="eager" />
        </Link>
        <span className={styles.location}>Coffee House<span>Virginia Beach</span></span>
        <a className={styles.menuLink} href="/menu">The menu <span aria-hidden="true">↗</span></a>
      </header>

      <section className={styles.gameStart} aria-labelledby="winter-rush-title">
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Baby, it’s cold outside</p>
          <h1 id="winter-rush-title">
            <button type="button" onClick={onPlay} className={styles.titlePlay} aria-label="Play Winter Rush">
              <span className={styles.titleWords}><span>WINTER</span>{" "}<span>RUSH</span></span>
              <span className={styles.titleHint} aria-hidden="true">▶ Tap to play</span>
            </button>
          </h1>
          <p className={styles.instructions}>Come in from the cold. Catch the winter specials and leave the chain coffee out in the snow.</p>
        </div>

        <div className={styles.portrait} aria-label="Featured winter drink">
          <div className={styles.spotlight} aria-hidden="true" />
          <div key={drink.slug} className={styles.imageWrap}>
            {failed.includes(drink.slug) ? (
              <div className={styles.imageFallback}><span aria-hidden="true">☕</span><p>{drink.label}</p></div>
            ) : (
              <Image src={drink.image} alt={`${drink.name} illustration`}
                width={drink.width} height={drink.height} unoptimized loading="eager" fetchPriority={selected === 0 ? "high" : "auto"}
                sizes="(min-width: 900px) 420px, (min-width: 600px) 340px, (max-width: 359px) 260px, 300px"
                className={styles.drinkImage}
                onError={() => setFailed((previous) => [...new Set([...previous, drink.slug])])} />
            )}
          </div>
          <div className={styles.drinkCopy} aria-live="polite" aria-atomic="true">
            <h2>{drink.name}</h2>
          </div>
        </div>

        <fieldset className={styles.flavors}>
            <legend>Meet the drinks</legend>
            <div className={styles.flavorGrid}>
              {winterDrinks.map((choice, index) => (
                <label key={choice.slug} className={styles.flavor}>
                  <input type="radio" name="winter-flavor" value={choice.slug} aria-label={choice.name}
                    checked={selected === index} onChange={() => onSelect(index)} />
                  <span className={styles.flavorOption}>
                    <span className={styles.thumbnail} aria-hidden="true">
                      {failed.includes(choice.slug) ? <span className={styles.thumbnailFallback}>☕</span> : (
                        <Image src={choice.image} alt="" width={choice.width} height={choice.height} unoptimized sizes="72px"
                          onError={() => setFailed((previous) => [...new Set([...previous, choice.slug])])} />
                      )}
                    </span>
                    <span className={styles.flavorLabel}>{choice.label}</span>
                    <span className={styles.selectionMark} aria-hidden="true">{selected === index ? "✓" : ""}</span>
                  </span>
                </label>
              ))}
            </div>
        </fieldset>

        <div className={styles.actions}>
            <button ref={playRef} type="button" onClick={onPlay} className={styles.play}><span className={styles.playIcon} aria-hidden="true">▶</span> Play Winter Rush <span aria-hidden="true">→</span></button>
            <a href={winterMenuHref} className={styles.flavorMenu}>See winter drinks <span aria-hidden="true">↗</span></a>
        </div>

        <div className={styles.details}>
          <p className={styles.eyebrow}>In your cup</p>
          <p className={styles.ingredients}>{drink.description}</p>
          <p className={styles.flavorNote}>{drink.note}</p>
        </div>
      </section>
      <footer className={styles.footer}><span>Colattao Coffee House</span><span>Virginia Beach, Virginia</span><a href="https://finacalleos.com" target="_blank" rel="noopener noreferrer">Experience by Fina Calle <span aria-hidden="true">↗</span></a></footer>
    </main>
  );
}
