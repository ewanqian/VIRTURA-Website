# VSP-R05 / CMS-01 · Studio case projection

2026-12-16 · Baseline `8fe3d484674c015cc330eee6b475e7961d6e976b` · In review

The active Studio homepage lists TITAN fourth, while its standalone page previously numbered it fifth and linked back to the circular matrix case. The public order in `data/cases.json` now controls the card order, seven bilingual counters and both wrap-around links on every case. The landing page HTML, original media, team credits and the maintenance site are unchanged.

## Editing

Use `data/cases.json` for order, titles, intros and selected images. `cardZh`, `cardEn` and `heroSub` retain deliberate differences from the main title. Preserve the local case IDs. `links` holds candidate project references to the portfolio. It neither imports personal text nor grants image or credit rights. The circular screen entry has no confirmed link. TIMER and Drop Flow remain separate personal records. `data/projects.csv` remains the historical intake list, including two non-home entries.

Run `node scripts/cases.mjs --write`, review the resulting HTML diff, then run `node scripts/cases.mjs` and `node scripts/qa-site-static.mjs`. The check compares all eight outputs, verifies the media references, bilingual numbers and 14 neighboring links. It runs inside the existing static-content check. Preserve authored gallery and production prose in each source page. Review any change to the selected image against its alt text and source edition.

## Validation

- Local Chromium 143 against the baseline and this candidate, each served over local HTTP. The homepage and seven case routes × 375, 768 and 1440 CSS px × Chinese and English × two revisions gave 96 samples. No horizontal overflow, visible undecoded image or runtime exception was recorded. External embeds and playback were not exercised.
- To reproduce the comparison, run `python3 -m http.server 4174 --bind 127.0.0.1` from each revision in turn. Set the language via the switcher. Follow the homepage project list in order, comparing each ordinal and previous/next pair, including the last to first transition.
- [TITAN footer screenshots](titan-navigation.jpg) show baseline left and revision right, ordered 1440 zh, 768 en, 375 zh, 375 en. Next remains West Bund and previous becomes TIMER / DROP FLOW.
- Static gate reported 0 errors and 0 media warnings. The broader R05 source and rights review is still pending, along with independent production verification. The public deployment target remains the maintenance directory.

## Rollback

Drop this branch or revert its isolated commit. Re-run the static gate on the original tree. No deployment settings, databases or source images need restoration.
