"use client";

import type { GameWonPayload } from "@/types/game";
import appTheme from "@/config/theme";

type VisualFlashPassProps = {
  payload: GameWonPayload;
  onPlayAgain: () => void;
};

/**
 * Post-win completion card.
 *
 * Visible UI is intentionally minimal for now â€” Colattao plans to
 * configure rewards / promos / share mechanics later. The underlying
 * helper modules (`rewardConfig`, `rewardCooldown`) are preserved on
 * disk so we can re-enable the claim / share / cooldown flow without
 * rewriting it.
 *
 * `payload` is accepted to keep the React/Phaser bridge contract intact;
 * we surface the Score so the player feels acknowledged.
 */
export default function VisualFlashPass({ payload, onPlayAgain }: VisualFlashPassProps) {
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/65 px-4 py-6 backdrop-blur-sm">
      <section className="coffee-card w-full max-w-sm px-6 pb-7 pt-8 text-center">
        {/* â”€â”€ Brand lockup â€” text-based, premium typography â”€â”€ */}
        <div className="brand-wordmark text-[34px] leading-none text-[var(--col-espresso)]"
             style={{ letterSpacing: "0.18em" }}>
          COLATTAO
        </div>
        <p
          className="mt-1 text-[10px] font-semibold text-[var(--col-espresso-3)]/85"
          style={{ letterSpacing: "0.42em" }}
        >
          COFFEE HOUSE
        </p>
        <div
          className="mx-auto mt-3 h-px w-24"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(156,107,31,0.7), transparent)",
          }}
        />

        <p className="brand-eyebrow mt-4 text-[var(--col-gold-deep)]">
          {appTheme.game.title} · Round Complete
        </p>

        {/* â”€â”€ Headline â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <h2
          className="brand-wordmark mt-2 text-[30px] leading-tight text-[var(--col-espresso)]"
          style={{ letterSpacing: "0.04em" }}
        >
          Warm up with Colattao
        </h2>

        <div className="ceramic-rule mx-auto my-4 w-3/4" />

        {/* â”€â”€ Subtext â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <p className="text-[13px] leading-snug text-[var(--col-espresso-3)]/85">
          {appTheme.game.copy.winMessage}
        </p>

        {/* â”€â”€ Score acknowledgement â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="mt-4 inline-flex items-baseline gap-2 rounded-full border border-[var(--col-gold-deep)]/30 bg-white/55 px-4 py-1.5">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--col-espresso-3)]/75">
            Score
          </span>
          <span className="font-mono text-base font-bold text-[var(--col-espresso)]">
            {payload.score}
          </span>
        </div>

        {/* â”€â”€ Single action â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <button
          type="button"
          onClick={onPlayAgain}
          className="btn-gold mt-6 w-full rounded-xl px-3 py-3 text-sm font-bold uppercase tracking-[0.18em]"
        >
          {appTheme.ui.playAgainButtonText}
        </button>
        <a href="/menu#fall-drinks" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[#632d32] underline underline-offset-4">Explore winter drinks ↗</a>
      </section>
    </div>
  );
}



