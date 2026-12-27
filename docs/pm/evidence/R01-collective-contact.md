# R01 · Collective contact during maintenance

28 December 2026 (UTC+8) · IN_REVIEW · Base `8fe3d48` · No dependencies.

The production root matched the maintenance HTML at this base. The pre-change check returned HTML and no-store headers on all 13 GET routes, plus an empty HEAD response. The old one-month estimate still appeared there. Those results apply only to the November artifact.

## Scope

The candidate keeps the same embedded logo, three files, root proxy and no-store policy. The complete site remains closed. A short bilingual contact page replaces the expired estimate. Six contributors can be read in place, with no legacy member or project paths reopened. All four allowed links require a deliberate click. Two are language-specific email subjects and two lead to Ewan Qian’s project records. There are no forms, accounts, automatic third-party requests or new rights claims.

- The team descriptions and names follow [the public staff and collaborators section](https://github.com/ewanqian/VIRTURA-Website/blob/8fe3d48/index.html#L243-L253). The roles describe individual practices, separate from the credits of each production.
- The two team works are documented in [TIMER](https://github.com/VIRTURA-SPACEPORT/VIRTURA-Collective/tree/main/works/timer) and [Drop Flow](https://github.com/VIRTURA-SPACEPORT/VIRTURA-Collective/tree/main/works/drop-flow). The linked [TIMER](https://ewanqian.site/works/timer.html) and [Drop Flow](https://ewanqian.site/works/drop-flow.html) records returned distinct project pages and HTTP 200.
- Enquiries go to [Ewan Qian’s public business address](https://github.com/ewanqian/portfolio/blob/26c72ef/react/src/components/sections/Contact.jsx#L21-L23) with a VIRTURA subject. The contact is named in both languages. Mail delivery was not tested.
- The broader studio site and account changes remain on separate review branches. This change has no effect on their release gates.

## Review and rollback

Local Chrome checks cover Chinese and English at 320, 375, 768 and 1440 px, with native disclosure open and closed. The comparison set includes eight original screens, eight closed and eight open. The before and after files below are representative captures. Language selection, keyboard disclosure, contact target, decoded logo and document width were checked for both languages.

| Browser state | Before | After |
| --- | --- | --- |
| Chinese, 375 px | [Notice](r01/contact-before-zh-375.jpg) | [Contact](r01/contact-after-zh-375.jpg) |
| English, 1440 px | [Notice](r01/contact-before-en-1440.jpg) | [Contributors visible](r01/contact-after-en-1440.jpg) |

Run the existing static and brand checks plus `node scripts/qa-maintenance.mjs`. On the Pages branch preview run the same maintenance check with `MAINTENANCE_ORIGIN` set to the preview origin. Check both languages and both project destinations before approval. After any release, repeat against the canonical origin. For rollback, restore deployment `12a46b9c` or revert the contact change and retest the original maintenance contract.
