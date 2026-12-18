# Current Milestone

## M08 — Production Launch: ACCEPTED (owner, 2026-11-02)

hydrorigor.com is live from `main`; www.hydrorigor.com 308-redirects to the apex.
Search Console (domain property) is verified, `sitemap-index.xml` is submitted, and
indexing was requested for `/` and `/crops/hydroponic-strawberries/`.
Earlier milestone and handoff files are archived as `milestones/M08/ARCHIVED_*_2026-11-02.md`.

## M09 — Content upgrade and scale: ACTIVE

Claude works this queue top to bottom, one item per branch and pull request, following
`CLAUDE.md` and the content standard in `AGENTS.md`. Tick an item (`[x]`) in the same PR
that ships it. Volumes are US monthly searches from `docs/research/M06_KEYWORD_RESEARCH.md`
(verified 2026-09-12); the monthly SEO review may reorder the open items.

### Done
- [x] Strawberry guide rebuilt (hydroponic strawberries, 8,100/mo)
- [x] Lettuce guide rebuilt (hydroponic lettuce, 4,400/mo)
- [x] Nutrients guide rebuilt (hydroponic nutrients, 3,600/mo)
- [x] Lab Garden rebrand, self-hosted fonts, guide template with contents and related reads
- [x] Real photos on every guide, section, the homepage and Start Here (PR #17)
- [x] Technical SEO: favicon and app icons, titles within 60 characters, default share image,
      privacy policy, author credential in structured data, internal milestone wording removed
- [x] Vercel Web Analytics enabled in production (owner, 2026-11-03)
- [x] Design update: one-row phone header, phone hero photos, compact guide meta, KeyTargets
      card, photo "Keep reading" cards, schema images, large image previews (PR #20)
- [x] Specific search titles for the strawberry, lettuce and nutrients guides
- [x] Email: ImprovMX forwarding live (DNS 2026-11-04); /contact/ shows hello@hydrorigor.com (2026-11-05)
- [x] Branded share images (public/og/) and Pinterest pins (public/pins/) for every guide;
      regenerate with `npm run images:share` after a title or photo change
- [x] US readers (2026-11-09): °F, gallons and inches beside metric, American spelling, IndexNow
      after each deploy, Pinterest bulk-upload CSV generator

### Queue (work top to bottom; one item per run)
Ordered on 2026-11-03 by opportunity: informational topics with low difficulty first.
`indoor hydroponic system` was moved down because its results page is dominated by shopping
listings and "best, tested" product roundups (Ubersuggest SERP, 2026-11-03); it needs a
buyer-oriented rewrite with named system types, done after the informational guides.

Re-ordered on 2026-11-05 from Search Console (first data, Nov 1–3; baseline in
`docs/research/search-console/2026-11-05-baseline.md`): items 3–5 are thin launch guides
(about 420–550 words) that Google is already showing for real searches, so rebuilding them
first is the fastest route to page 1. Keep each page's route and title intent.

1. [x] `/crops/hydroponic-lettuce-seeds/` — hydroponic lettuce seed (2,400, difficulty 20); rebuilt 2026-11-05
2. [x] Phase 2 manifest (plan IDs 26+) with tests, in its own PR, so new guides can be added (PR #23)
3. [x] `/best/hydroponic-system-for-home-growers/` — rebuilt 2026-11-06 ("Best Hydroponic System for Home Growers: DWC, NFT or Drip?"). Search
       Console: position 14 for "most effective hydroponic system", 3 impressions, page average 30.
       Answer "which system is most effective / best for a home" directly by crop, with sources.
Re-ordered on 2026-11-06 for traffic and buyer intent (plan: `docs/research/GROWTH_PLAN_2026-11.md`).
Figures are US monthly volume / SEO difficulty from Ubersuggest (2026-11-06) unless noted.
Rule: thin pages Google already shows come first, then the highest volume-to-difficulty topics,
mixing in one new guide for every two or three rebuilds.

4. [x] `/nutrients-water/hydroponic-nutrients-for-tomatoes/` — rebuilt 2026-11-06 ("Hydroponic Nutrients for Tomatoes: EC, pH & Feeding by Stage"). Search Console:
       "hydroponic fertilizer tomatoes" (position 62) and "best hydroponic nutrients for
       tomatoes" (position 66); "hydroponic nutrients tomatoes" 140 / 20.
5. [x] `/systems/diy-hydroponic-system-for-beginners/` — rebuilt 2026-11-06 ("DIY Hydroponic System for Beginners: 3 Builds, Step by Step"). Search Console:
       "diy hydroponics systems" (position 81) and "hydroponics diy system" (position 99).
6. [x] `/systems/deep-water-culture-hydroponics/` — rebuilt 2026-11-07 ("Deep Water Culture Hydroponics: DWC Setup, Oxygen & pH"). "hydroponic system deep water culture"
       4,400 / 25; "hydroponic system dwc" 2,900 / 28. Search Console: 4 impressions, position 54.
7. [x] New guide, plan ID 59 (repurposed): hydroponic towers — published 2026-11-07 at `/systems/hydroponic-tower-garden/` — "hydroponic tower" 6,600 / 33,
       "hydroponic tower diy" 1,300 / 32. How towers work, crops, light, DIY versus kits;
       research-based, no product picks until an affiliate programme is approved.
8. [x] `/systems/indoor-hydroponic-systems-for-home/` — rebuilt 2026-11-08 ("Indoor Hydroponic Systems for Home: 6 Types Compared"); buyer-oriented, no product picks. "hydroponic system
       indoor" 3,600 / 25; "indoor hydroponic system" 2,900 / 33; "indoor gardening hydroponic
       system" 2,400 / 16 (CPC $3.29). Results page is shopping-heavy (2026-11-03 note above).
9. [x] `/crops/nft-hydroponic-strawberries/` — rebuilt 2026-11-09 ("NFT Hydroponic Strawberries: Slope, Flow, pH & EC Setup"). "strawberry hydroponic system" 2,400 / 26.
Moved to the top on 2026-11-09 by the daily Search Console check (rule: position 8–20 with 30+
impressions in 28 days).

10. [x] `/best/hydroponic-system-for-home-growers/` — strengthening pass done 2026-11-09 (crop-by-crop answer in the first sentence, trial yields in the "most effective" FAQ, equipment table by system, kit and equipment FAQs, links from the strawberries and nutrients guides). Was: strengthening pass (already rebuilt 2026-11-06, #30):
        clearer direct answer, intent match for "most effective hydroponic system" (position 14.0),
        more internal links. Search Console (Nov 1–7): 32 impressions, position 15.5,
        0 clicks; previous check 29 impressions, position 10.9. Keep the title (changed 2026-11-06).
11. [x] New guide `/crops/hydroponic-basil/` (plan ID 41) — published 2026-11-09 ("Hydroponic Basil: pH, EC, Light & Harvest Guide"). hydroponic basil (880, difficulty 11; Ubersuggest 2026-11-03).
12. [x] `/crops/hydroponic-tomatoes/` — rebuilt 2026-11-10 ("Hydroponic Tomatoes: pH, EC, Light, Spacing & Pruning"). hydroponic tomatoes (1,900, difficulty 29).
13. [x] `/best/hydroponic-systems-for-sale/` — rebuilt 2026-11-11 ("Hydroponic Systems for Sale: 9 Checks Before You Buy"). "hydroponic system sale" 1,600 / 24;
        "hydroponic system for sale" 1,300 / 28.
14. [x] `/best/hydroponic-systems-for-beginners/` — rebuilt 2026-11-12 ("Best Hydroponic System for Beginners: What to Start With"). Search Console: 6 impressions, position 46.5.
15. [x] `/crops/hydroponic-lettuce-systems/` — rebuilt 2026-11-12 ("Hydroponic Lettuce Systems: NFT vs DWC vs Kratky Compared"). "nutrient film hydroponic system" 1,300 / 30;
        hydroponic lettuce systems (1,000, difficulty 28).
16. [x] `/nutrients-water/hydroponic-nutrient-solution/` — rebuilt 2026-11-13 ("Hydroponic Nutrient Solution: ppm, EC, pH & When to Change"). "hydroponic nutrients solution" 720 / 25.
17. [x] New guide `/systems/kratky-hydroponics/` (plan ID 28) — published 2026-11-13 ("Kratky Hydroponics: No-Pump Setup, Air Gap & Crops"); linked from five guides.
18. [x] New guide `/best/hydroponic-ph-meter/` (plan ID 66) — published 2026-11-14 ("pH Meter for
        Hydroponics: How to Choose & Calibrate"). "ph meter hydroponics" 590 / 15. No named picks;
        add them only after an affiliate programme is approved.
19. [x] `/crops/hydroponic-tomato-seeds/` — rebuilt 2026-11-14 ("Hydroponic Tomato Seeds: Best Varieties & How to Start Them"). hydroponic tomatoes seeds (480, difficulty 16).
20. [x] `/nutrients-water/organic-hydroponic-nutrients/` — rebuilt 2026-11-15 ("Organic Hydroponic Nutrients: Yields, Problems & Fixes"). "organic hydroponic nutrients" 390 / 18.
21. [x] `/systems/smart-indoor-hydroponic-systems/` — rebuilt 2026-11-15 ("Smart Indoor Hydroponic Systems: Light, Crops & Upkeep"); no brands or product picks
        ("click and grow" 5,400 / 35 is the nearest brand demand; add named units only if Click & Grow approves the owner).
22. [x] Remaining launch-guide rebuilds (all done 2026-11-17), one per run: ~~`/nutrients-water/how-to-mix-hydroponic-nutrients/`~~
        (rebuilt 2026-11-15, "How to Mix Hydroponic Nutrients: Order, Rates & EC Check"; "mixing hydroponic nutrients" 140 / 19), ~~`/nutrients-water/powder-vs-liquid-hydroponic-nutrients/`~~
        (rebuilt 2026-11-16, "Powder vs Liquid Hydroponic Nutrients: Mixing, Storage & EC"; "hydroponic nutrients powder" 170 / 19), ~~`/nutrients-water/hydroponic-nutrients-for-vegetables/`~~
        (rebuilt 2026-11-16, "Hydroponic Nutrients for Vegetables: EC & pH by Crop"; "hydroponic nutrients vegetables" 140 / 15), ~~`/best/indoor-hydroponic-system-kits/`~~
        (rebuilt 2026-11-16, "Indoor Hydroponic System Kits: What's Included & What to Add"),
        ~~`/best/hydroponic-nutrients-for-home-growers/`~~ (rebuilt 2026-11-17, "Best Hydroponic Nutrients: How to Choose by Crop & Type"; "best hydroponic nutrients" 260 / 20),
        ~~`/reviews/masterblend-hydroponic-nutrients/`~~ (rebuilt 2026-11-17, "Masterblend Hydroponic Nutrients: Rates per Gallon & Mixing"; "masterblend hydroponic nutrients" 210 / 22),
        ~~`/reviews/general-hydroponics-nutrients/`~~ (rebuilt 2026-11-17, "General Hydroponics Nutrients: Flora Feed Chart, EC & pH"; 170 / 23).
Moved to the top on 2026-11-22 by the daily Search Console check (rule: position 8–20 with 30+
impressions in 28 days).

23. [x] `/best/hydroponic-system-for-home-growers/` — second strengthening pass done 2026-11-22 (answer leads with yield by crop, "what most effective means" section with Missouri water/fertilizer and plant-loss ranking, trial-yield bar chart, links to 12 system and equipment guides, US/metric units, tightened to about 2,450 words). Was: second strengthening pass (rebuilt 2026-11-06, #30;
        first pass 2026-11-09): clearer direct answer, intent match for the queries it shows for
        ("most effective hydroponic system" position 14.0), more internal links. Search Console
        (Nov 1–20, checked 2026-11-22): 37 impressions, position 19.8, 0 clicks; previous check
        36 impressions, position 20.1. Keep the title (changed 2026-11-06).
Moved to the top on 2026-11-26 by the daily Search Console check (rule: position 8–20 with 30+
impressions in 28 days).

24. [x] `/nutrients-water/hydroponic-nutrients-for-tomatoes/` — strengthening pass done 2026-11-26 ("Hydroponic Nutrients for Tomatoes: Best Fertilizer, EC & pH": answer leads with the best fertilizer format, new "Best hydroponic fertilizer for tomatoes" section with a format table, label-check diagram, 4-18-38 rates and label arithmetic, FloraSeries EC compared with tomato targets, two new troubleshooting rows, links to 15 guides and tools, about 2,480 words). Was: strengthening pass (rebuilt 2026-11-06,
        "Hydroponic Nutrients for Tomatoes: EC, pH & Feeding by Stage"): clearer direct answer, intent
        match for the tomato-fertilizer queries it shows for ("best hydroponic nutrients for tomatoes"
        3 impressions at 62.3, "hydroponic fertilizer tomatoes" 2 at 63.0, "tomato hydroponic nutrients"
        1 at 10.0, "hydroponic tomato fertilizer" 1 at 54.0), more internal links. Search Console
        (Nov 1–24, checked 2026-11-26): 44 impressions, position 20.0, 0 clicks; previous check
        42 impressions, position 20.9. Keep the route and title intent; never invent figures.
25. [x] New guides from the 100-article plan (IDs 26–55), in plan order, skipping IDs already done.
        Done: ~~ID 26 `/systems/what-is-hydroponics/`~~ (published 2026-11-18, "What Is Hydroponics? How It Works, Systems & Key Numbers").
        ~~ID 27 `/systems/types-of-hydroponic-systems/`~~ (published 2026-11-18, "Types of Hydroponic Systems: DWC, NFT, Drip & 5 More").
        ~~ID 29 `/systems/nft-hydroponic-system/`~~ (published 2026-11-19, "NFT Hydroponic System: Slope, Flow, Spacing & Setup").
        ~~ID 30 `/systems/ebb-and-flow-hydroponics/`~~ (published 2026-11-19, "Ebb and Flow Hydroponics: Flood Timing, Media & Setup").
        ~~ID 31 `/systems/dutch-bucket-hydroponics/`~~ (published 2026-11-20, "Dutch Bucket Hydroponics: Setup, Drip Rates & Best Crops").
        ~~ID 32 `/systems/drip-hydroponic-system/`~~ (published 2026-11-20, "Drip Hydroponic System: Emitters, Timing, Drain & Setup").
        ~~ID 33 `/systems/aeroponics-vs-hydroponics/`~~ (published 2026-11-21, "Aeroponics vs Hydroponics: Yields, Mist Timing & Risks").
        ~~ID 34 `/equipment/hydroponic-reservoir-size/`~~ (published 2026-11-21, "Hydroponic Reservoir Size: Gallons per Plant by System"; first equipment guide, `/equipment/` removed from `EMPTY_SECTION_PATHS`).
        ~~ID 35 `/equipment/hydroponic-water-pumps/`~~ (published 2026-11-21, "Hydroponic Water Pumps: GPH, Head Height & Sizing").
        ~~ID 36 `/equipment/air-pump-for-dwc-hydroponics/`~~ (published 2026-11-21, "Air Pump for DWC Hydroponics: Sizing, Stones & Oxygen").
        ~~ID 38 `/equipment/hydroponic-growing-media/`~~ (published 2026-11-22, "Hydroponic Growing Media: Rockwool, Coir, Clay & Perlite"; taken out of order by an owner-started run so it would not clash with the morning run on ID 37).
        ~~ID 37 `/equipment/hydroponic-net-pots/`~~ (published 2026-11-22, "Hydroponic Net Pots: Sizes, Hole Saws, Depth & Reuse").
        ~~ID 39 `/equipment/rockwool-vs-coco-coir/`~~ (published 2026-11-23, "Rockwool vs Coco Coir: pH, Water, Yield & Which to Use").
        ~~ID 40 `/equipment/leca-hydroponics/`~~ (published 2026-11-23, "LECA for Hydroponics: pH, Best Systems, Rinsing & Reuse"; shipped by a run whose ID 39 draft was overtaken by #117).
        ~~ID 42 `/crops/hydroponic-peppers/`~~ (published 2026-11-23, "Hydroponic Peppers: pH, EC, Temperature & Harvest Guide").
        ~~ID 43 `/crops/hydroponic-cucumbers/`~~ (published 2026-11-23, "Hydroponic Cucumbers: pH, EC, Temperature & Pruning Guide").
        ~~ID 44 `/crops/hydroponic-microgreens/`~~ (published 2026-11-24, "Hydroponic Microgreens: Seed Rates, Light, EC & Harvest Days").
        ~~ID 45 `/crops/best-herbs-for-hydroponics/`~~ (published 2026-11-24, "Best Herbs for Hydroponics: pH, EC, Light & Easiest Picks").
        ~~ID 47 `/crops/hydroponic-kale/`~~ (published 2026-11-25, "Hydroponic Kale: pH, EC, Light & Harvest Guide"; taken by an owner-started session while the morning run took ID 46).
        ~~ID 46 `/crops/hydroponic-spinach/`~~ (published 2026-11-25, "Hydroponic Spinach: pH, EC, Temperature & Bolting Guide").
        ~~ID 48 `/crops/hydroponic-green-onions/`~~ (published 2026-11-25, "Hydroponic Green Onions: pH, Spacing, Regrowth & Harvest").
        ~~ID 49 `/crops/hydroponic-cilantro/`~~ (published 2026-11-25, "Hydroponic Cilantro: pH, EC, Light & Bolting Guide").
        ~~ID 50 `/crops/hydroponic-mint/`~~ (published 2026-11-26, "Hydroponic Mint: pH, EC, Cuttings & Harvest Guide").
        ~~ID 51 `/crops/hydroponic-strawberry-yield/`~~ (published 2026-11-27, "Hydroponic Strawberry Yield per Plant: Varieties & Light").
        ~~ID 52 `/crops/hydroponic-strawberry-nutrient-schedule/`~~ (published 2026-11-27, "Hydroponic Strawberry Nutrient Schedule: EC & pH by Stage").
        ~~ID 53 `/nutrients-water/hydroponic-lettuce-ph-ec/`~~ (published 2026-11-28, "Hydroponic Lettuce pH & EC: Targets, ppm & Fixes").
        ~~ID 54 `/nutrients-water/hydroponic-tomato-ph-ec/`~~ (published 2026-11-28, "Hydroponic Tomato pH & EC: Targets by Stage, ppm & Fixes").
        ~~ID 55 `/crops/best-hydroponic-plants-for-beginners/`~~ (published 2026-11-29, "Best Hydroponic Plants for Beginners: 8 Easy Crops & Targets"; Stage 3, IDs 26–55, now complete).
        Next: Stage 3 is done. IDs 56–58 and 60–65 and 67 wait for an affiliate programme (plan notes); the next item needs a queue decision by the monthly SEO review (2026-12-01), e.g. Stage 5 troubleshooting guides (IDs 81+) in plan order.
Moved to the top on 2026-12-05 by the daily Search Console check (rule: position 8–20 with 30+
impressions in 28 days). Take this before item 26.

30. [x] `/best/hydroponic-systems-for-beginners/` — strengthening pass done 2026-12-05 ("Best Hydroponic System for Beginners: Setup & Equipment": first sentence names the best and easiest system, new "Hydroponics equipment for beginners" section with an essential-versus-optional list and an equipment-by-system diagram, "Best indoor hydroponic system for beginners" subsection, source-conflict table (pH, dissolved oxygen, solution changes, volume per lettuce), equipment FAQ, South Dakota State P-00337 re-read and added as a source, 24 internal links plus inbound links from the types-of-systems and air pump guides, about 2,480 words). Was: strengthening pass (rebuilt 2026-11-12, "Best Hydroponic
        System for Beginners: What to Start With"): clearer direct answer, intent match for the beginner
        queries in the report ("best hydroponic system for beginners" 23 impressions at 27.7, "hydroponics
        equipment for beginners" 5 at 8.2, "best hydro system for beginners" 3 at 38.3, "hydroponics systems
        for beginners" 3 at 48.7, "easiest hydroponic system for beginners" 2 at 26.0, "best indoor hydroponic
        system for beginners" 1 at 7.0), more internal links. Search Console (Nov 5–Dec 2, checked
        2026-12-05): 80 impressions, position 19.8, 0 clicks; previous check 82 impressions, position 21.4.
        Keep the route and title intent; never invent figures.

Moved to the top on 2026-12-09 by the daily Search Console check (rule: position 8–20 with 30+
impressions in 28 days). Take this before item 26.

33. [x] `/best/hydroponic-nutrients-for-home-growers/` — strengthening pass done 2026-12-10 ("Best Hydroponic Nutrients: Solution by Crop, Dry & Organic": first sentence names the nutrient to buy first, new "best hydroponic nutrient solution: one, two or three parts?" section with the University of Missouri calcium-by-recipe table and chart, "Best dry hydroponic nutrients" section with three dry recipes, expanded "Organic hydroponic fertilizers" section, source-conflict table, two new sources (Kratky CTAHR stock solutions, UConn/UMass organic fertilizers), 11 more internal links). Was: strengthening pass (rebuilt 2026-11-17, "Best Hydroponic
        Nutrients: How to Choose by Crop & Type"; never strengthened): clearer direct answer naming the nutrient
        type to buy first, intent match for "best hydroponic nutrients" searches, more internal links. Search
        Console (Nov 10–Dec 7, checked 2026-12-09): 39 impressions, position 19.9, 0 clicks; previous check
        (Nov 6–Dec 3) 39 impressions at 29.4. Nutrient queries near that position in the report (page not
        confirmed per query): "best hydroponic nutrient solution" 10 at 18.9, "best dry hydroponic nutrients"
        3 at 17.7, "organic hydroponic fertilizers" 4 at 19.5, "best hydroponic solution" 1 at 9.0. No named
        products until an affiliate programme is approved. Keep the route and title intent; never invent figures.

Added 2026-12-11 at the owner's request ("improve before publishing"). Search Console (Nov 12–Dec 9,
checked 2026-12-11): 988 impressions but only 2 clicks in 28 days, average position 44.6, impressions per
day flat for about 10 days, and 18 pages "Discovered - currently not indexed". Google is not keeping up
with new pages, and the pages it already shows sit on pages 3–5. Until items 34–37 are done, publish no
new guides: take these first, top to bottom, before item 26 (whose remaining IDs 99–100 improve existing
tool pages and may follow). Each is a strengthening pass, not a rebuild: answer the queries the page
already shows for in the first sentence, match their intent in a section, add internal links from related
guides, keep the route and title intent, never invent figures. Change a title only if it is 14+ days since
the last change, and add a "Changes to watch" row in `docs/research/search-console/log.md`. Queries listed
below are report rows that match each topic; the page they land on is not confirmed per query.

34. [x] `/nutrients-water/hydroponic-nutrients-for-tomatoes/` — second strengthening pass done 2026-12-12 ("Hydroponic Nutrients for Tomatoes: Best Fertilizer & Rates": first sentence names the fertilizer and its grams per gallon; new "How much fertilizer per gallon, by stage" section converting the UF/IFAS HS796 4-18-38 stock-tank program to g/gal and g/10 L with a new chart, UF/IFAS Table 1 vs Table 3 conflict shown; new "Bottled nutrients: scaling by stage" section (Ohio State half/three-quarter strength rule); water use per plant (UF/IFAS HS1274); EC and pH cut to a short summary that hands off to the tomato pH and EC guide, and that guide's and the tomatoes guide's link text now point here for fertilizer and rates, so the three pages split intent: fertilizer and rates here, targets and fixes there, growing on the crop page). Was: second strengthening pass (first pass 2026-11-26,
        #135). Slipping: 76 impressions at 40.4 (was 44 at 20.0 before the pass, 86 at 36.1 on Dec 9); it has
        1 of the site's 2 clicks. Queries: "best hydroponic nutrients for tomatoes" 8 at 51.2, "hydroponic
        fertilizer tomatoes" 5 at 60.4, "hydroponic nutrients for tomatoes" 2 at 60.5, "tomato hydroponic
        nutrients" 1 at 63.0, "hydroponic tomato fertilizer" 1 at 57.0, "ec for tomatoes hydroponics" 1 at 1.0.
        Check overlap with `/nutrients-water/hydroponic-tomato-ph-ec/` and `/crops/hydroponic-tomatoes/` so the
        three pages do not compete; make each one's intent distinct and link them to each other.
35. [x] `/crops/hydroponic-spinach/` — strengthening pass done 2026-12-12 (afternoon run; title kept: first sentence answers "can you grow spinach hydroponically" with pH, EC, temperature and harvest days; new "Water spinach is a different plant" section for "hydroponic water spinach" (UGA Circular 1368 DWC trial, federal noxious weed under 7 CFR 360.200, UF/IFAS) with a comparison card; spinach-vs-lettuce DLI response (HortScience 2019); two new FAQs; 7 new outbound links (tip burn, kale, reservoir temperature, light schedule, lettuce bolting, Kratky, water changes) and 3 new inbound links from the kale, reservoir temperature and light schedule guides). Was: strengthening pass (updated 2026-11-25, never strengthened). The site's
        most-shown page: 121 impressions at 42.9. Most of its queries are coded strings ("spinach72617" 52 at
        45.1 and similar, 102 impressions in all) that say nothing about intent; the readable ones are
        "hydroponic spinach" 1 at 69.0, "spinach in hydroponics" 1 at 69.0, "spinach hydroponic" 1 at 73.0 and
        "hydroponic water spinach" 1 at 63.0. Sharpen the direct answer for "hydroponic spinach" and add links.
36. [x] `/systems/hydroponic-tower-garden/` — strengthening pass done 2026-12-13 (title kept; first sentence defines a hydroponic tower garden and how it works; new "What is a tower garden?" section (hydroponic trickle vs aeroponic towers, UF/IFAS 2019) and a four-step "How does a hydroponic tower work?" section with a step diagram; pump-timing source-conflict table (Oklahoma State continuous vs Touliatos 1 min/hour vs Georgia 3 on/12 off); Touliatos 2016 full text re-read (PPFD 491 to 134 top to base, 43% less fresh weight at the base, 13.8× yield per floor area) with a new light chart; Georgia 2025 tower vs DWC result; metric units; 13 new outbound and 3 new inbound links). Was: strengthening pass (published 2026-11-07, never strengthened).
        65 impressions at 45.6, rising (55 on Dec 9). Queries: "hydroponic tower garden" 5 at 37.6, "hydro garden
        tower" 5 at 38.8, "tower garden" 4 at 46.0, "hydroponic tower" 2 at 39.0, "hydroponic garden tower" 2 at
        46.5, "how does a hydroponic tower work" 1 at 74.0. Lead with what a tower garden is and how it works.
37. [x] `/systems/diy-hydroponic-system-for-beginners/` — strengthening pass done 2026-12-13 (afternoon run; title kept: first sentence answers how to build a DIY system as a beginner with sizes, solution per plant, EC and pH; new "Build it yourself or buy a kit?" section pointing buyers to the beginner-systems and kits guides so the two pages split build vs buy; new "Build 2b: a 5-gallon DWC bucket" section for "diy dwc hydroponics" (UF/IFAS Volusia re-read) with a step diagram; Georgia C1315 small tote build re-read; pH source-conflict table and chart (5.0–6.8 across six sources); metric units; 17 new outbound and 2 new inbound links). Was: strengthening pass (rebuilt 2026-11-06). 23 impressions
        at 29.1, the closest of these to page 2. Beginner and DIY queries: "diy hydroponics for beginners" 1 at
        71.0, "diy dwc hydroponics" 1 at 48.0; check which beginner queries it shares with
        `/best/hydroponic-systems-for-beginners/` and keep the two intents distinct (build it yourself vs what to buy).

Added 2026-12-15 by the Tuesday content run: the queue was empty except item 32 (dated for the 2027-01-01
review), so, following the 2026-12-11 owner direction (strengthen pages Google already shows rather than publish
new ones), the run took the highest-impression page that had never had a strengthening pass.

38. [x] `/nutrients-water/hydroponic-nutrients/` — strengthening pass done 2026-12-15 (title kept; first sentence answers what hydroponic nutrients are with pH, EC, check and replace intervals; new "How to test nutrient levels" section (Kentucky, Oklahoma State, SARE FNE24-085 EC-vs-ion data), "Hydroponic feeding schedule" section with a schedule card and a two-week vs three-to-four-week source conflict, "Nutrients for a small hydro setup" (Georgia C1315, Kratky CTAHR), "Hard water and hydroponic nutrients" with a decision diagram and source-limits conflict table (Missouri, UMass, Purdue, University of Arizona subtraction example); troubleshooting table; two new sources (UMass water quality, Arizona CEAC Ch. 10); 7 new internal links). Search Console (Nov 12–Dec 9, checked 2026-12-11): 83 impressions at 66.6, 0 clicks; matching queries "nutrients for small hydro setup" 12 at 82.0, "hard water hydroponic nutrients" 10 at 82.8, "hydroponic feeding basics" 3 at 73.7, "how to test nutrient levels in hydroponics" 3 at 81.0, "hydroponic feeding schedule" 1 at 58.0 (page not confirmed per query).
39. [x] `/systems/what-is-hydroponics/` — strengthening pass done 2026-12-15 (afternoon run; added by that run because the queue was empty again: next-highest-impression page never strengthened, 53 impressions at 68.7, Search Console Nov 12–Dec 9). Title kept; first sentence now answers what hydroponics is and how it works; new "How a hydroponic system works, step by step" subsection with a five-step loop diagram; new "What crops are grown hydroponically?" section (USDA ERS 2024: tomatoes, lettuce and cucumbers about 60–70% of US CEA crops in 2009 and 2019; crop-group table and EC chart from Oklahoma State HLA-6722); new "What is hydroponic farming?" section (USDA NASS 2024 CHS Table 1: 2,994 operations and $703 million in 2019, 3,731 and $1.01 billion in 2024, food crops under protection, not hydroponics only); three new FAQs; 6 new internal links. Matching queries (page not confirmed per query): "hydroponics" 14 at 70.9, "hydroponic crops" 11 at 81.9, "hydroponic" 8 at 45.9, "how does hydroponics work" 5 at 81.4, "what is hydro farming" 4 at 66.5, "what is hydroponic system" 2 at 88.0.

40. [x] `/nutrients-water/organic-hydroponic-nutrients/` — strengthening pass done 2026-12-15 (owner-started session, "complete everything"; title kept, description updated; first sentence defines organic hydroponic nutrients and gives the yield gap (about 9–36% less in media); two new trials (Ohio State 2024: on one organic fertilizer, substrate containers beat DWC by 15–44% and NFT by 29–60%; Purdue Son et al.: about 36% less biomass, a dose about twice as high matched conventional) correct the old "no DWC trial" statement; new "Types of organic hydroponic nutrients" section (fish, alginic, humic; UConn handling rules: spoilage within 7 days, ammonium build-up below 60 °F); yield-gap source-conflict table; system-ranking diagram; "Pre-mineralizing" section (Meeboon et al. 2022, multiple parallel mineralization); three new sources; 8 new internal links). Search Console (Nov 12–Dec 9, checked 2026-12-11): 36 impressions at 72.0; "organic hydroponic nutrients" 16 at 80.1, "hydroponic organic nutrients" 14 at 86.7.

Added 2026-12-16 by the Wednesday content run: the queue was empty again except item 32 (dated for the 2027-01-01
review), so, following the 2026-12-11 owner direction, the run took the highest-impression page never strengthened.
`/systems/drip-hydroponic-system/` and `/equipment/air-pump-for-dwc-hydroponics/` tie at 13 impressions (Search
Console Nov 12–Dec 9, checked 2026-12-11); drip was taken because more report queries match it (11 vs 5).

41. [x] `/systems/drip-hydroponic-system/` — strengthening pass done 2026-12-16 (title kept, description updated; first sentence now names it a hydroponic drip irrigation system; new "Hydroponic drip irrigation system: the parts, in order" section with a parts-in-flow-order diagram and parts table, what a garden drip kit gets wrong for hydroponics (WSU FS030E 0.2–4 gph emitters; Clemson HGIC 1814 30 psi, over 40 pops emitters, 150/200 mesh), and a component-order source conflict (WSU vs Illinois Extension); pressure row in the quick-answer table; unsourced "two emitters for large plants" removed; new FAQ on garden kits; three new sources; 4 new internal links (water pumps, reservoir size, water changes, root rot)). Search Console: 13 impressions at 72.3; queries "hydroponic drip irrigation system" 6 at 71.2, "hydroponic drip system" 2 at 76.5, "drip system hydroponics" 1 at 71.0, "drip irrigation hydroponics" 1 at 85.0, "drip systems hydroponics" 1 at 96.0 (page not confirmed per query). Next empty-queue candidate: `/equipment/air-pump-for-dwc-hydroponics/` (13 at 57.8).

Added 2026-12-16 by an owner-started session ("complete any due task"): the queue was empty again except item 32,
and the handoff named `/equipment/air-pump-for-dwc-hydroponics/` as the next page never strengthened.

42. [x] `/equipment/air-pump-for-dwc-hydroponics/` — strengthening pass done 2026-12-16 (title kept, description updated; first sentence now answers "air pump in hydroponics": only systems with roots in still water (DWC buckets, totes, rafts) need one; new "Which hydroponic systems need an air pump?" section with a system table (DWC Oregon State EM 9455; Kratky UF/IFAS HS1488; NFT Purdue 2016; ebb and flow Oregon State EM 9458; Dutch buckets and drip Oregon State EM 9456) and a decision diagram `which-hydroponic-systems-need-an-air-pump.svg`; "Air pump or water pump?" subsection; two new FAQs; three registered sources added to the page; 6 new internal links (NFT, ebb and flow, Dutch buckets, drip, types of systems, reservoir temperature)). Search Console (Nov 17–Dec 14, checked 2026-12-16): 13 impressions at 57.8; queries "air pump in hydroponics" 3 at 77.0, "dwc air pump" 2 at 53.0 (page not confirmed per query). No new figures. Next empty-queue candidates (10–29 impressions, never strengthened): `/systems/deep-water-culture-hydroponics/` waits for item 32; `/equipment/hydroponic-water-pumps/` (10 at 57.9). Follow-up the same day (Wednesday afternoon scheduled run, which had started item 42 before #209 opened and merged its unique parts on top): the page said no source gives an air-per-gallon rate, but Utah State (Langenfeld and Bugbee 2024, already used in the DWC guide) gives about 100 mL/min per liter; new sizing section with a tank-size table and chart (`dwc-air-flow-by-tank-size.svg`, 0.4 L/min per gallon vs the fish-tank rule), depth and back pressure (University of Arizona AZAqua, new source), "Air stones: size, type and placement" (Agriculture and Agri-Food Canada, new source), air-flow KeyTargets item and quick-answer rows, a fine-bubble FAQ, a back-pressure troubleshooting row, inbound links from the Kratky and ebb-and-flow guides; prose tightened to about 2,500 words.

Added 2026-12-17 at the owner's request ("Add all 8", in reply to a shortlist of new articles). The
2026-12-11 "improve before publishing" hold covered items 34–37, which are done. Figures: Ubersuggest, US,
2026-12-17, monthly volume / SEO difficulty; none of these topics has a HydroRigor page yet. Take them top to
bottom, one per run, before going back to strengthening passes. Search Console showed 37 pages not indexed on
2026-12-11, so new URLs may take a while to be indexed. Except item 43 (plan ID 65), each is a new
plan ID: rows 102–108 are already in `docs/research/PHASE2_CONTENT_PLAN.md` (44 = 102 through 50 = 108) and
the manifest test and content validator bounds are raised to 108.
Done (2026-12-17): at the owner's request ("Now do these all") items 43–50 were written, one pull request
each, and published after he reviewed and approved them ("I reviewed and approved"); bylines are Najeeb.
Their share images and pins were drawn with a sharp stand-in (no Chromium in that run): re-render them with
`npm run images:share` on a machine with Chromium (done 2026-12-17 in the item 51 PR). Re-check
the keyword figures before writing; never invent numbers.

43. [x] New guide, published 2026-12-17 at `/best/hydroponic-grow-light/` ("Grow Lights for Hydroponics: PPFD, Efficacy, Height & Cost"; plan ID 65; approved by the owner, byline Najeeb; share image and pin drawn with a stand-in, re-render with Chromium). Was: plan ID 65 brought forward as a how-to-choose guide (as ID 66 was): grow lights for
        hydroponics, proposed route `/best/hydroponic-grow-light/`. "grow lights for hydroponics" (1,300 / 28),
        "hydroponic grow lights" (880 / 31), "led grow lights for hydroponics" (320 / 28). Cover light type,
        PPFD and DLI targets, wattage, hanging distance and cost to run; hand hours and DLI by crop to the
        light schedule guide. No named products until an affiliate programme is approved. Links: light
        schedule, lettuce, microgreens, tomatoes, herbs.
44. [x] New guide: mason jar hydroponics, published 2026-12-17 at `/systems/mason-jar-hydroponics/` ("Mason Jar Hydroponics: Jar Size, Net Pots & Herbs"; plan ID 102; approved by the owner, byline Najeeb). Was: proposed route `/systems/mason-jar-hydroponics/`. "mason jar
        hydroponics" (390 / 28), "mason jar hydroponics diy" (40 / 30). The Kratky guide has no jar section:
        jar size, net pot fit, blocking light, water level and air gap, which herbs fit. Use the owner's
        `basil-kratky-jar` photo. Links: Kratky, basil, best herbs, net pots, algae.
45. [x] New guide: EC to ppm conversion chart, published 2026-12-17 after the owner approved it (byline Najeeb) at `/nutrients-water/ec-to-ppm/` ("EC to ppm: Conversion Chart for the 500 and 700 Scales"; plan ID 103). Was: proposed route `/nutrients-water/ec-to-ppm/`. "ec to ppm"
        (110 / 13), "ec to ppm chart" (70 / 12), "ec to ppm conversion" (70 / 12), "convert ec to ppm"
        (50 / 12), "hydroponic ppm chart" (50 / 22); Search Console already shows "hydroponics tds levels".
        Explain the 500 and 700 scales, a conversion table, and which scale a meter uses. Distinct from the
        pH and EC targets tool (targets by crop), which this links to. Links: nutrient solution, EC too high,
        EC too low, lettuce pH and EC, pH and EC targets tool.
46. [x] `/nutrients-water/hydrogen-peroxide-hydroponics/` — new guide published 2026-12-17 ("Hydrogen Peroxide in Hydroponics: Dose, Uses & Risks"; approved by the owner, byline Najeeb; share image, pin and Pinterest row still to make, see handoff). Was: new guide: hydrogen peroxide in hydroponics, proposed route
        `/nutrients-water/hydrogen-peroxide-hydroponics/`. "hydrogen peroxide hydroponics" (210 / 24). Dose by
        strength, when it helps and when it harms roots or beneficial microbes, and how it compares with
        cooler water and water changes, from extension or peer-reviewed sources. Links: root rot, algae,
        reservoir temperature, water changes.
47. [x] New guide: hydroponic blueberries, published 2026-12-17 at `/crops/hydroponic-blueberries/` ("Hydroponic Blueberries: pH, EC, Media & Container Setup"; plan ID 105; approved by the owner, byline Najeeb; share image, pin and Pinterest CSV still to make, no Playwright Chromium here). Was: proposed route `/crops/hydroponic-blueberries/`. "hydroponic
        blueberries" (320 / 22). Low pH needs, media and container systems. Links: strawberries, pH too low,
        Dutch buckets, rockwool vs coco coir.
48. [x] New guide: hydroponic potatoes, published 2026-12-17 after the owner approved it (byline Najeeb) at `/crops/hydroponic-potatoes/` ("Hydroponic Potatoes: Systems That Work, pH, EC & Harvest"; plan ID 106; share image, pin and Pinterest row still to generate, see the handoff). Was: proposed route `/crops/hydroponic-potatoes/`. "hydroponic potatoes"
        (390 / 25), "growing hydroponic potatoes" (50 / 14). Say plainly which systems work for tubers and
        which do not. Links: Dutch buckets, ebb and flow, growing media, aeroponics vs hydroponics.
49. [x] New guide: hydroponic garlic, published 2026-12-17 at `/crops/hydroponic-garlic/` ("Hydroponic Garlic: Greens vs Bulbs, pH, Chilling & Harvest"; plan ID 107; approved by the owner, byline Najeeb). Was: proposed route `/crops/hydroponic-garlic/`. "hydroponic garlic"
        (210 / 30), "hydroponic garlic growing" (90 / 30). Greens from cloves vs full bulbs. Links: green
        onions, Kratky, best herbs.
50. [x] New guide: hydroponic rosemary, published 2026-12-17 after the owner approved it (byline Najeeb), "Hydroponic Rosemary: Cuttings, pH, EC, Light & Harvest" (plan ID 108; no extension EC/pH target exists, so the page shows what four soilless trials used and Oklahoma State's sage range, labelled as such). Was: proposed route `/crops/hydroponic-rosemary/`. "hydroponic rosemary"
        (210 / 13). The best-herbs guide found no extension EC or pH target for rosemary: check sources first,
        and if none can be found, show the shared herb range and say so rather than inventing a target.
        Links: best herbs, mint (cuttings), light schedule, basil.

51. [x] New guide: hydroponic bok choy, published 2026-12-17 at `/crops/hydroponic-bok-choy/` ("Hydroponic Bok Choy: pH, EC, Spacing, Light & Harvest"; plan ID 109; Thursday afternoon scheduled run, taken from the reserve below because no other item was open; reviewed and approved by the owner the same day, byline Najeeb). "hydroponic bok choy" (170 / 29, same shortlist data). Direct answer: pH 5.5–6.5, EC 1.5–2.0 (Singapore Food Agency 2.0–2.5 shown as a conflict), 64–68 °F, about 6 in apart, baby heads 32–35 days from sowing. Eight new sources (Singapore Food Agency x2, Wageningen 2025 photoperiod trial, UF/IFAS HS1337, University of Guam FPP-07, Ontario OMAFRA, Tennessee W 844-B, SARE Northeast manual); three diagrams.

Added 2026-12-18 at the owner's request ("future runs should write the arugula guide next and do more updates
to existing pages"): item 52 first, then item 53, one page per run.

52. [x] New guide: hydroponic arugula, published 2026-12-18 at `/crops/hydroponic-arugula/` ("Hydroponic Arugula: pH, EC, Light, Spacing & Regrowth"; plan ID 110; Friday scheduled run; byline HydroRigor Editorial until the owner approves). Was: proposed route `/crops/hydroponic-arugula/`, plan ID 110. "hydroponic
        arugula" (170 / 29, same shortlist data as items 44–51). Add plan row 110 to
        `docs/research/PHASE2_CONTENT_PLAN.md` and raise the manifest test and content validator bounds to 110 in
        the same PR. Cover pH, EC, temperature, light/DLI, spacing, days to harvest, baby vs full leaf,
        cut-and-come-again regrowth and bolting, from extension or peer-reviewed sources; if a figure is not
        published for arugula, say so rather than borrowing lettuce numbers unlabeled. Links: bok choy, lettuce,
        kale, spinach, microgreens, lettuce bolting, tip burn, light schedule, pH and EC chart.
53. [ ] Strengthening passes on published pages that have never had one, one page per run, in this order
        (Search Console 2026-12-17 check, Nov 18–Dec 15, impressions at average position):
        `/crops/hydroponic-tomatoes/` (22 at 53.7; rebuilt 2026-11-10, no pass since),
        `/problems/hydroponic-nutrient-burn/` (22 at 71.0), `/equipment/hydroponic-water-pumps/` (10 at 57.9),
        `/systems/ebb-and-flow-hydroponics/` (9 at 66.9), `/equipment/leca-hydroponics/` (8 at 27.1),
        `/equipment/rockwool-vs-coco-coir/` (7 at 20.1), `/crops/hydroponic-lettuce-systems/` (6 at 23.3).
        Before each pass, check the latest file in `docs/research/search-console/` and take a page that has
        moved into positions 8–20 with 30+ impressions first (the standing ranking-work rule). Same pattern as
        items 38–42: keep the route and title intent, answer the page's matching queries in the first
        sentence, add sourced sections, a diagram, a source-conflict table where sources disagree, and internal
        links; no invented figures. Tick each page here as it ships; when the list is done, the next run adds
        the next never-strengthened pages from the latest check.
        From 2026-12-18 these passes take turns with the new guides in items 54–68: after item 52, one new
        guide, then one page from this list, then the next new guide, and so on.

Added 2026-12-18, approved by the owner ("Add all 15"), from a search-data shortlist (Ubersuggest, US, 2026-12-18, volume / SEO difficulty).
Take these in order after item 52, taking turns with item 53's page passes (one new guide, then one pass).
Each guide's PR adds its plan row (IDs 111–125 in this order) to `docs/research/PHASE2_CONTENT_PLAN.md` and
raises the manifest test and content validator bounds to that ID. Same rules as items 44–52: extension or
peer-reviewed sources, say so when a figure is not published for the crop rather than borrowing another crop's
numbers unlabeled, and add internal links both ways.

54. [ ] New guide: how to use rockwool cubes, proposed route `/equipment/rockwool-cubes/`, plan ID 111.
        "rockwool cubes" (1,900 / 13), "hydroponics rockwool cubes" (480 / 31), "growing in rockwool cubes" (170
        / 23), "how to use rockwool cubes" (70 / 25), "rockwool cubes for seeds" (70 / 24), "mold on rockwool
        cubes" (50 / 17). Cover cube sizes, soaking and pH conditioning, seeding depth, watering, transplanting
        into net pots, mold, and reuse; link to and from `/equipment/rockwool-vs-coco-coir/` (which keeps the
        media comparison) so the two pages do not compete.
55. [ ] New guide: aquaponics vs hydroponics, proposed route `/systems/aquaponics-vs-hydroponics/`, plan ID 112.
        "aquaponics vs hydroponics" (1,600 / 37), "aquaponics vs hydroponics vs aeroponics" (170 / 20). Compare
        yields, nutrient control, start-up time, cost, upkeep and food safety from extension or peer-reviewed
        sources; link to the aeroponics comparison.
56. [ ] New guide: starting seeds for hydroponics, proposed route `/systems/hydroponic-seed-starting/`, plan ID
        113. "hydroponic seed starting" (720 / 30), "germinating seeds for hydroponics" (110 / 37), "hydroponic
        seed starting system" (70 / 27). Cover starter media, germination temperature, light, when to start
        feeding, and when to transplant; link to rockwool cubes, seedlings dying and lettuce seeds.
57. [ ] New guide: fruits you can grow hydroponically, proposed route `/crops/hydroponic-fruits/`, plan ID 114.
        "hydroponic fruit" (260 / 24), "hydroponic fruits" (210 / 13), "list of hydroponic fruits and
        vegetables" (90 / 15). A list with the system, space and light each fruit needs; link to strawberries,
        tomatoes, peppers, cucumbers, blueberries and watermelon.
58. [ ] New guide: hydroponic carrots, proposed route `/crops/hydroponic-carrots/`, plan ID 115. "hydroponic
        carrots" (320 / 29), "growing hydroponic carrots" (40 / 29), "how to grow hydroponic carrots" (30 / 18).
        Cover media depth, short-rooted varieties, pH, EC and days to harvest.
59. [ ] New guide: hydroponic watercress, proposed route `/crops/hydroponic-watercress/`, plan ID 116.
        "hydroponic watercress" (320 / 31; figure from the 2026-12-17 shortlist data). Cover pH, EC, water
        temperature, light, spacing and cut-and-come-again harvest.
60. [ ] New guide: hydroponic broccoli, proposed route `/crops/hydroponic-broccoli/`, plan ID 117. "hydroponic
        broccoli" (170 / 30), "hydroponic broccoli seeds" (70 / 23). Cover heading vs microgreens, pH, EC,
        spacing, temperature and days to harvest.
61. [ ] New guide: hydroponic watermelon, proposed route `/crops/hydroponic-watermelon/`, plan ID 118.
        "hydroponic watermelon" (170 / 31). Cover system (Dutch buckets or other media beds), pollination,
        support, pH, EC and realistic indoor limits.
62. [ ] New guide: hydroponic corn, proposed route `/crops/hydroponic-corn/`, plan ID 119. "hydroponic corn"
        (140 / 20). Cover whether it is worth growing indoors, system, pollination, pH, EC and space.
63. [ ] New guide: are hydroponic vegetables as nutritious?, proposed route
        `/systems/are-hydroponic-vegetables-nutritious/`, plan ID 120. "are hydroponic vegetables as nutritious"
        (50 / 26), "are hydroponic vegetables healthy" (40 / 18), "do hydroponic vegetables taste different" (40
        / 11), "do hydroponic vegetables have less nutrients" (30 / 28). Answer from peer-reviewed comparisons
        of hydroponic and soil-grown crops; show where studies disagree.
64. [ ] New guide: hydroponic cabbage, proposed route `/crops/hydroponic-cabbage/`, plan ID 121. "hydroponic
        cabbage" (110 / 23), "hydroponic cabbage growing" (30 / 15). Cover pH, EC, spacing, temperature and days
        to harvest; link to bok choy and kale.
65. [ ] New guide: hydroponic dill, proposed route `/crops/hydroponic-dill/`, plan ID 122. "hydroponic dill"
        (110 / 20), "hydroponic dill seeds" (70 / 22). Cover pH, EC, light, bolting and harvest; link to the
        herbs guide.
66. [ ] New guide: hydroponic onions, proposed route `/crops/hydroponic-onions/`, plan ID 123. "hydroponic
        onions" (110 / 19), "hydroponic onions growing" (40 / 24). Bulb onions; link to green onions and keep
        that page for scallions.
67. [ ] New guide: hydroponic radishes, proposed route `/crops/hydroponic-radishes/`, plan ID 124. "hydroponic
        radishes" (110 / 26; figure from the 2026-12-17 shortlist data). Cover media depth, pH, EC and days to
        harvest.
68. [ ] New guide: hydroponic celery, proposed route `/crops/hydroponic-celery/`, plan ID 125. "hydroponic
        celery" (110 / 25; figure from the 2026-12-17 shortlist data). Cover pH, EC, temperature, blanching and
        days to harvest.

Reserve for later: none left from the 2026-12-17 shortlist (bok choy shipped as item 51; arugula is item 52; watercress,
radishes and celery are items 59, 67 and 68). Strawberry pH
("strawberry ph" 260 / 29, mostly soil intent) belongs in the strawberries guide at item 32's 2027-01-01 check,
not a new page.

Added 2026-11-29 by the afternoon content run: the queue was empty, so it took the first unblocked plan
item the handoff named (Stage 5, plan order). The monthly SEO review (2026-12-01) may reorder the rest.

26. [x] Stage 5 troubleshooting guides from the 100-article plan (IDs 81–98), in plan order, in `/problems/`
        unless the plan names another section; IDs 99–100 improve the existing tool pages instead.
        Done: ~~ID 81 `/problems/hydroponic-ph-too-high/`~~ (published 2026-11-29, "Hydroponic pH Too High: Causes, Fixes & How to Lower It"; first troubleshooting guide, `/problems/` removed from `EMPTY_SECTION_PATHS`).
        ~~ID 82 `/problems/hydroponic-ph-too-low/`~~ (published 2026-11-30, "Hydroponic pH Too Low: Causes, Fixes & How to Raise It").
        ~~ID 83 `/problems/hydroponic-ph-keeps-changing/`~~ (published 2026-11-30, "Hydroponic pH Keeps Changing: Why It Drifts & How to Fix It"; afternoon run).
        ~~ID 84 `/problems/hydroponic-ec-too-high/`~~ (published 2026-12-01, "Hydroponic EC Too High: Signs, Causes & How to Lower It").
        ~~ID 86 `/problems/hydroponic-root-rot/`~~ (published 2026-12-01, "Hydroponic Root Rot: Symptoms, Causes & How to Fix It"; afternoon run, taken ahead of plan order by the monthly SEO review).
        ~~ID 85 `/problems/hydroponic-ec-too-low/`~~ (published 2026-12-03, "Hydroponic EC Too Low: Signs, Causes & How to Raise It").
        ~~ID 87 `/problems/algae-in-hydroponic-system/`~~ (published 2026-12-03, "Algae in Hydroponic Systems: Causes, Prevention & Removal"; afternoon run).
        ~~ID 88 `/problems/yellow-leaves-hydroponics/`~~ (published 2026-12-04, "Yellow Leaves in Hydroponics: Causes by Leaf & How to Fix"; afternoon run).
        ~~ID 89 `/problems/hydroponic-tip-burn/`~~ (published 2026-12-05, "Hydroponic Tip Burn: Causes, Airflow & How to Stop It"; afternoon run).
        ~~ID 90 `/problems/hydroponic-nutrient-deficiency-chart/`~~ (published 2026-12-07, "Hydroponic Nutrient Deficiency Chart: Symptoms & Fixes").
        ~~ID 91 `/problems/hydroponic-nutrient-burn/`~~ (published 2026-12-07, "Hydroponic Nutrient Burn: Signs, EC Fixes & Recovery"; afternoon run).
        ~~ID 92 `/problems/hydroponic-seedlings-dying/`~~ (published 2026-12-08, "Hydroponic Seedlings Dying: Causes, Fixes & Prevention").
        ~~ID 93 `/problems/hydroponic-lettuce-bolting/`~~ (published 2026-12-08, "Hydroponic Lettuce Bolting: Causes, Temps & Prevention"; afternoon run).
        ~~ID 94 `/problems/hydroponic-tomato-flowers-dropping/`~~ (published 2026-12-09, "Hydroponic Tomato Flowers Dropping: Temps, Humidity & Fixes").
        ~~ID 95 `/problems/hydroponic-strawberries-not-fruiting/`~~ (published 2026-12-09, "Hydroponic Strawberries Not Fruiting: Causes, Temps & Fixes"; afternoon run).
        ~~ID 96 `/nutrients-water/hydroponic-reservoir-temperature/`~~ (published 2026-12-10, "Hydroponic Reservoir Temperature: Ideal Range & Control"; afternoon run; plan section "nutrients", so it lives in `/nutrients-water/`).
        ~~ID 97 `/equipment/hydroponic-light-schedule/`~~ (published 2026-12-11, "Hydroponic Light Schedule: Hours & DLI by Crop").
        ~~ID 98 `/nutrients-water/how-often-change-hydroponic-water/`~~ (published 2026-12-11, "How Often to Change Hydroponic Water: Schedule by System"; afternoon run; last Stage 5 guide).
        ~~ID 99 `/tools/nutrient-mixing-calculator/`~~ (improved 2026-12-14, "Hydroponic Nutrient Calculator: Scale Label Doses by Volume": teaspoon and gram dose units, a strength box (50% seedlings per Masterblend; 50/75/100% tomato stages per Ohio State HYG-1437), up to three parts per run, plus about 1,900 words of sourced guidance with two diagrams, worked examples, stock dilution, EC check, troubleshooting and FAQ; NIST Handbook 44 and NIST Metric Kitchen registered).
        ~~ID 100 `/tools/ph-ec-targets/`~~ (improved 2026-12-14, "Hydroponic pH & EC Chart: Targets for 25 Crops"; afternoon run: direct answer, KeyTargets, quick-answer table, a 25-crop chart with pH, EC and ppm (Oklahoma State HLA-6722 Table 2 for 20 crops, crop-guide sources for kale, cilantro, mint, microgreens and green onions), EC by stage, source-conflict table, EC-to-ppm section (UC ANR, newly registered), steps, troubleshooting and FAQ; two diagrams; the context records table kept). Item 26 is done.
        Was (monthly SEO review, 2026-12-01): ID 86 `/problems/hydroponic-root-rot/` first, ahead of plan order:
        "hydroponic root rot" 210 / difficulty 12 (Ubersuggest, US, 2026-12-01), the only Stage 5 topic with
        measurable demand in this check. "hydroponic ec too low" (ID 85) was 0 / 4, "yellow leaves hydroponics"
        (ID 88) 10 / 13 and "hydroponic nutrient deficiency chart" (ID 90) 0 / 4 on the same date, so ID 85
        follows ID 86 only to keep the EC pair together. After ID 86, take items 27 and 28 (ranking work),
        then return here for ID 85 and IDs 87–98 in plan order. The daily Ubersuggest quota (3 reports on
        the free tier) ran out before IDs 87, 89 and 91–98 were measured; the next review should check them.

Added 2026-12-01 by the monthly SEO review. Ubersuggest (US, 2026-12-01) shows Google ranking these
pages for low-difficulty, higher-volume terms on pages 3–6; a strengthening pass (clearer direct
answer for the ranked query, more internal links, no invented figures) is the cheapest way to move them.

27. [x] `/systems/deep-water-culture-hydroponics/` — strengthening pass (rebuilt 2026-11-07; strengthened 2026-12-02: direct "what is a DWC hydroponic system" answer, depth/spacing/air conflict table, DWC vs Kratky vs NFT diagram and table, Virginia Tech SPES-464 re-read, 10 more internal links). Ranked for
        "deep water culture hydroponic systems" (4,400 / 21) at 52, "deep water culture hydroponics system"
        (3,600 / 17) at 58, "hydroponic dwc" (1,900 / 29) at 64 and "hydroponics system dwc" (4,400 / 22) at 69
        (Ubersuggest, US, 2026-12-01). Keep the route and title intent.
28. [x] `/best/hydroponic-ph-meter/` — strengthening pass done 2026-12-02 ("Hydroponic pH Meter: How to Choose, Calibrate & Store": answer names the meter to buy in the first sentence, new meter-vs-strips section, probe lifespan 1–2 years and a keep/clean/replace probe check, storage source-conflict table, two new sources (Penn State water quality toolkit, Wisconsin DNR pH tips); taken while #154 (item 27) waits for the owner). Was: strengthening pass (published 2026-11-14). Ranked for "hydroponics ph
        meter" (480 / 14) at 28, "hydroponic ph meter" at 57 and "hydroponic ph meters" at 71 (Ubersuggest, US,
        2026-12-01): the closest page to page 1 among measured terms. No named products until an affiliate
        programme is approved.
29. [x] `/crops/hydroponic-strawberries/` — strengthening pass done 2026-12-04 ("Hydroponic Strawberries: Best Plants, pH, EC & Light Guide": first sentence names the plants to grow, new "Best strawberry plants for hydroponics" section with a variety trial table, plant-form table (dormant crowns, plugs, runners, seed), plant-picker diagram, KeyTargets card, spacing and first-fruit rows, FAQ, new source UMN "Strawberry varieties and purchasing plants", 15 internal links). Was: strengthening pass, after two more Stage 5 guides ship. Ranked for
        "strawberry plants for hydroponics" (6,600 / 26) at 55 and "hydros strawberry" (1,000 / 24) at 30
        (Ubersuggest, US, 2026-12-01). Answer "which strawberry plants to grow hydroponically" near the top.

Added 2026-12-06 at the owner's request, from the NoSoilSolutions analysis in
`docs/research/COMPETITORS_2026-11.md` (figures: Ubersuggest, US, 2026-12-06, volume / SEO difficulty).
NoSoilSolutions ranks for these with thin, unsourced pages; take items 30 and 31 before returning to item 26.

30. [x] `/crops/hydroponic-lettuce/` — strengthening pass done 2026-12-06 (first sentence answers how to grow lettuce hydroponically with pH, EC, DLI, spacing and days to harvest; KeyTargets card; spacing and days-to-harvest source table (Kentucky, Cornell, Alabama, Virginia Tech) with a seed-to-harvest diagram; DLI conflict (Kentucky 12–17, Cornell 17, Purdue 15–20); Cornell handbook re-read; links added to Kratky, root rot, yellow leaves, EC too low and algae). Was: strengthening pass (last updated 2026-11-12, before the KeyTargets card
        existed). Targets "lettuce hydroponics" (6,600 / 28), where NoSoilSolutions sits at 39 with a page that
        gives no DLI and cites nothing. Add the KeyTargets card, answer "how to grow lettuce hydroponically" in
        the first sentence with pH, EC, DLI, spacing and days to harvest, and add any missing internal links
        (lettuce seeds, lettuce pH/EC, lettuce systems, tip burn, DWC). Keep the route and title intent.
31. [x] New guide: wick hydroponics, published 2026-12-06 at `/systems/wick-hydroponics/` ("Wick Hydroponics: Wick Size, Media, Crops & Setup"; plan ID 101, manifest and content-validator bounds raised to 101; afternoon run). Was: proposed route `/systems/wick-hydroponics/`. "wick hydroponics" (1,000 / 36)
        and "wick system" (720 / 32); NoSoilSolutions ranks 7–11 with an unsourced explainer, and HydroRigor has
        no wick page. Cover wick count and diameter, media, reservoir depth, which crops suit it, and why it
        fails for heavy feeders, from extension sources. Not in the 100-article plan: add it as plan ID 101 in
        `docs/research/PHASE2_CONTENT_PLAN.md` and raise the manifest test's upper bound to 101 in the same PR.
32. [ ] Re-measure, at the monthly SEO review on 2027-01-01 (a month after their last passes), before any more
        work on them: `/crops/hydroponic-strawberries/` ("hydroponic strawberries" 6,600 / 31; NoSoilSolutions
        at 20–33) and `/systems/deep-water-culture-hydroponics/` ("deep water culture hydroponic system"
        3,600 / 33; NoSoilSolutions at 7–18). If still past page 2, add the gaps NoSoilSolutions covers:
        strawberry flowering by plant type (day-neutral, everbearing, June-bearing) and crown rot, and a
        5-gallon DWC bucket build (NoSoilSolutions ranks 2 for "diy deep water culture bucket"). Also measure
        `/equipment/hydroponic-growing-media/` for "growing media hydroponics" (3,600 / 22; NoSoilSolutions at 9).

### New articles
Monthly SEO review, 2026-12-01: no topics added. The only fresh keyword figure for an unplanned or
unscheduled topic this month was "hydroponic root rot" (210 / 12, Ubersuggest US 2026-12-01), which is
already plan ID 86 and now leads item 26. Ubersuggest's free daily quota ran out and OpenRush has no
credits, so no other candidates could be measured; none are added without data.

Any page that the daily Search Console check finds at positions 8–20 with 30+ impressions
goes to the top of this queue (ranking work); pages already in the top 10 with CTR below the
benchmark in the baseline file get a title and description review instead.

### Blocked on the owner
- [ ] Affiliate links: after the owner joins a programme, add merchants in
      `src/data/merchants/`, enable disclosures and link through `AffiliateLink`
