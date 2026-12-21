"use client";

import Image from "next/image";
import { useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./pastry-case.module.css";

type Pastry = { name: string; price: string | null; description?: string };
const path = "/assets/colattao/pastry-case";
const photos: Record<string, string> = {
  "Lemon Italian Cake": "lemon-italian",
  "Chocolate Mousse Cake": "chocolate-mousse",
  "Churro Bundt Cake": "churro-bundt",
  "Raspberry Donut Cheesecake": "raspberry-donut",
  "Mango Guava Cheesecake": "mango-guava",
  "Flan Cake": "flan",
  "Pistachio Tres Leches": "pistachio-tres-leches",
  "Dubai Chocolate Torte": "dubai-torte",
};

function PastryPhoto({ photo, large = false }: { photo?: string; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={large ? styles.largePhoto : styles.photo} aria-hidden="true">
      {photo && !failed ? (
        <Image src={`${path}/${photo}${large ? "" : "-thumb"}.webp`} alt=""
          fill unoptimized loading={large ? "eager" : "lazy"} onError={() => setFailed(true)} />
      ) : <span className={styles.ornament}>✧</span>}
    </span>
  );
}

export default function PastryCase({ items }: { items: Pastry[] }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const previousScroll = useRef(0);
  const [selected, setSelected] = useState<Pastry | null>(null);
  useLayoutEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  return (
    <section className={styles.case} aria-labelledby={`${id}-case`}>
      <div className={styles.banner}>
        <h3 id={`${id}-case`}>From the Pastry Case</h3>
        <p>Tap a pastry for a closer look</p>
      </div>
      <ul className={styles.shelves}>
        {items.map((item) => (
          <li key={item.name}>
            <button type="button" aria-haspopup="dialog" className={styles.card} onClick={(event) => {
              opener.current = event.currentTarget;
              previousScroll.current = window.scrollY;
              setSelected(item);
            }}>
              <PastryPhoto photo={photos[item.name]} />
              <span className={styles.label}>
                <strong>{item.name}</strong>
                {item.description && <span>{item.description}</span>}
                <span>{item.price}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.foot}>Illustrated previews. Ask staff for today’s selection.</p>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={`${id}-dessert`} onKeyDown={(event) => {
        // Close is currently the only focusable control in the native modal.
        if (event.key === "Tab") event.preventDefault();
      }} onClose={() => {
        setSelected(null);
        opener.current?.focus({ preventScroll: true });
        window.scrollTo({ top: previousScroll.current, behavior: "instant" });
      }}>
        <div className={styles.dialogHeading}>
          <h4 id={`${id}-dessert`}>{selected?.name}</h4>
          <form method="dialog"><button type="submit">Close</button></form>
        </div>
        {selected && (
          <>
            <PastryPhoto key={selected.name} photo={photos[selected.name]} large />
            {selected.description && <p>{selected.description}</p>}
            <p>Ask staff about price and availability.</p>
            {photos[selected.name] && <p className={styles.disclaimer}>Illustrated preview.</p>}
          </>
        )}
      </dialog>
    </section>
  );
}
