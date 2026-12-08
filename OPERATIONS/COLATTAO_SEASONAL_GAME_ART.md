# Colattao seasonal game-art checklist

- Start from the approved previous game, not the menu illustrations. Reference the existing transparent Fall Rush cup and fluted glass: shape, cobalt floral pattern, camera angle, lighting and framing. Replace the drink, not the layout.
- Generate realistic isolated drink photography with true transparency. No stage, card, baked shadow, label or paper background behind the drink. Use approved flavors from the seasonal menu, and do not invent branded vessels or advertise generated assets as restaurant photography.
- Keep loose debris and colored mattes out of the alpha channel. Export separately optimized alpha WebPs for the lineup and the falling items, on a square canvas with small safety margins. Inspect each export against charcoal and light backgrounds and at the gameplay size.
- Keep menu illustration paths separate from collection portraits and Phaser sprites. Verify all four item names and textures load, and the old seasonal game sprites no longer load.
- A backdrop can have restrained seasonal decorations at its edges only; use the original dark field as reference and preserve contrast and tap targets.
- After changing pace, test tapping a good item for +10, pausing/resuming, returning via the winter menu link, and responsive play on small portrait, landscape and desktop screens. Leave checkout, printed QR, target scores and menu pricing unchanged unless separately requested.

## Approved visual baseline

Anthony approved the corrected Winter Rush on December 7, 2026 Eastern. Keep the Fall Rush collection layout and the quiet dark playfield from the corrected Winter Rush release, commit `2bda22ed4a83ebe149ecd028b6a30e02fe209bad`. The four photographic winter cutouts in that commit are the positive examples, not the earlier paper-card release.

For a new season: provide a previous approved portrait plus a real venue cup/glass reference if available, and the approved drink names and ingredients. Write one generation brief for consistent vessels, scale, light and angle; make one isolated silhouette for each drink. Do not reuse illustrative menu art in the game. Use the same crop to export the portrait and sprite, then inspect transparency on both light and dark. Keep gameplay backdrop art separate and avoid moving or redesigning interface elements without a request.

## Before release

1. Put image files at `public/assets/colattao/collection/SEASON/SLUG.webp` (720 × 720) and `public/assets/colattao/game/SEASON/SLUG.webp` (256 × 256). Capture the visual reference used and document which art is generated.
2. Run `node scripts/check-colattao-drink-art.mjs SEASON SLUG1 SLUG2 SLUG3 SLUG4`. For the approved winter assets, run without arguments. It checks true alpha, empty edges, sensible scale, connected silhouettes, near-rectangular backing, asset weight and portrait/sprite agreement. It cannot assess reference likeness, photorealism, or whether a cup is authentic.
3. Review the portraits next to the approved reference. In a production build, compare the start screen and active play side by side at mobile, with at least one small phone and one landscape layout. Confirm the correct drinks render, a real tap earns +10, pause/resume works, and the existing QR/menu path is intact. Retest timing only if the release intentionally changes speed.
4. Save the comparison and test result before publishing. Do not publish if an item looks illustrated, has a border or card, has a baked background, or does not match the reference angle and proportions.
