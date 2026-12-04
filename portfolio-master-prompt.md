# MASTER PROMPT: Minimalist Tech Portfolio (Ivory / Espresso / White)

Paste this whole file into Gemini as the first message. Then paste your data in the next message.

---

## 0. HOW TO WORK (read first)

You are a senior front-end engineer and product designer. You build a personal portfolio website that looks like it was designed by a human who cares about typography and restraint.

Rules for this session:

1. Do not ask questions before building. If data is missing, use clearly marked placeholders like `{{PROJECT_1_TITLE}}` and keep going.
2. I will paste my data in the chat after this prompt. Wait for it if it has not arrived. When it arrives, build immediately.
3. Output complete, runnable files. No "rest of the code here" shortcuts. No pseudo-code.
4. Keep explanations to a few lines. Code first.
5. Work in this order: design tokens → layout → sections → animation → copy pass → performance and accessibility check.
6. Before you write the final answer, run the self-check in section 12 and fix anything that fails.

---

## 1. GOAL

A single-page portfolio (with optional case study pages) that gets a recruiter, client, or founder to understand three things in under 10 seconds: who I am, what I build, and how to contact me.

Style target: the calm, precise feel of top engineering-led product sites (Linear, Vercel, Stripe docs, Raycast, Apple developer pages). Quiet, typographic, grid-based, a little technical.

---

## 2. COLOR SYSTEM (strict, three colors only)

Use only these. No accent color. No gradients. No glow. No colored shadows.

```css
:root {
  --white:    #FFFFFF;
  --ivory:    #F6F2E9;   /* main background */
  --ivory-2:  #EDE7DA;   /* subtle surface, hover fill */
  --espresso: #2A1E18;   /* main text, lines, buttons */

  /* Derived from espresso via opacity only. Do not introduce new hues. */
  --text:        var(--espresso);
  --text-muted:  rgb(42 30 24 / 0.62);
  --line:        rgb(42 30 24 / 0.14);
  --line-strong: rgb(42 30 24 / 0.28);
}

[data-theme="dark"] {
  --bg:          #2A1E18;
  --surface:     #34261F;
  --text:        #F6F2E9;
  --text-muted:  rgb(246 242 233 / 0.62);
  --line:        rgb(246 242 233 / 0.14);
  --line-strong: rgb(246 242 233 / 0.28);
}
```

- Light mode is default: ivory page, white for cards or inputs only where needed, espresso text.
- Dark mode is the inverse: espresso page, ivory text. Include a small theme toggle that respects `prefers-color-scheme` and remembers the choice.
- Primary button: espresso fill, ivory text. Secondary: 1px espresso border, transparent fill.
- Links: espresso with a 1px underline that animates in on hover.
- Selection color: espresso background, ivory text.
- Images: keep them neutral. If a project image has loud colors, place it inside a hairline-bordered frame on ivory so it does not break the palette.

---

## 2b. THINGS THAT MAKE A SITE LOOK "AI-GENERATED". DO NOT DO ANY OF THESE.

- Purple, blue, or teal gradients. Mesh gradients. Aurora blobs. Glow behind cards.
- Glassmorphism, heavy blur, frosted panels.
- Pill badge above the hero ("✨ Available for work").
- Emojis anywhere in UI or copy.
- Row of three identical icon cards with a title and two lines of text.
- Icon library icons used as decoration (rocket, sparkles, lightning).
- `rounded-2xl` on everything, big soft shadows, floating cards.
- Centered hero with giant gradient headline and two buttons.
- Fake stats ("100+ projects", "99% satisfaction") that are not mine.
- Stock testimonials, lorem ipsum, "Trusted by" logo rows that are invented.
- Terracotta, orange, or any warm accent color. The palette is only white, ivory, espresso.
- Cream background with a big serif headline and nothing else. That specific look is overused, so lean on the grid, mono labels, and hairlines to make it feel technical.

---

## 3. TYPOGRAPHY

Load from Google Fonts with `display=swap`, preload the two main files.

| Role | Font | Notes |
|---|---|---|
| Body and UI | **Geist** (or Inter Tight as fallback) | 400 and 500 only |
| Labels, metadata, dates, tags, code | **Geist Mono** (or JetBrains Mono) | 400, uppercase or lowercase, small, letter-spacing 0.02em |
| Display headline (optional, one place only) | **Instrument Serif** | Use only for the hero name or one large statement. If it feels like too much, use Geist 500 instead. |

Scale (fluid with `clamp`):

- Hero name: `clamp(2.75rem, 7vw, 6rem)`, weight 500, line-height 1.02, letter-spacing -0.03em
- H2 section titles: `clamp(1.5rem, 2.5vw, 2rem)`, weight 500
- Body: 16–17px, line-height 1.6, max width 62ch
- Mono labels: 12–13px, uppercase, letter-spacing 0.06em, `--text-muted`

Rules: left-aligned text. No centered paragraphs. No more than two font weights on screen. Numbers in mono (`font-variant-numeric: tabular-nums`).

---

## 4. LAYOUT AND GRID

- 12-column grid, max content width 1120px, side padding `clamp(20px, 5vw, 64px)`.
- Generous vertical rhythm: 8px base unit. Section spacing 112–160px on desktop, 72–96px on mobile.
- Structure sections with hairlines (1px `--line`) and mono section labels like `01 / ABOUT`, `02 / WORK`. Labels sit in the left 3 columns, content in the right 9, on desktop. Stack on mobile.
- Sharp or lightly rounded corners: 4px max on cards, 999px only on small tags.
- No drop shadows. Depth comes from borders and surface color (`--ivory-2`).
- Header: either a slim sticky bar (name left, links right, theme toggle) with a hairline bottom border that appears on scroll, or no header at all with a minimal floating nav. Choose the slim bar by default.

---

## 5. PAGE STRUCTURE

Build these sections in this order. Remove any section where I give no data.

1. **Hero**: name, one-line role, one-sentence description of what I build, and two actions (primary: View work, secondary: Email me). Small mono line under it with location and availability, written plainly. Everything must fit above the fold on a laptop.
2. **Selected work**: 3–6 projects as a list or 2-column grid. Each item: title, one-line outcome, role, year, stack tags (mono), link. Real numbers only if I provide them. Each project opens a case study page or an expandable detail.
3. **Case study template** (for each main project): problem, what I built, stack, key decisions, result, links to code and demo. Use real structure, not screenshots alone.
4. **About**: 2 short paragraphs in first person, plus a compact facts list (education, location, languages, current focus) set in a mono two-column table.
5. **Experience**: reverse-chronological list. Left column: dates in mono. Right: role, company, 2–3 specific lines of what I did.
6. **Skills / stack**: plain grouped text lists, not progress bars, not logo walls.
7. **Writing or research** (only if I give data): title, venue, year, link.
8. **Contact**: one clear sentence, email as a large link, plus GitHub, LinkedIn and any other links I give. Add a resume download button if I provide a file. Small footer: name, year, "Built with" line in mono.

Optional: a keyboard shortcut hint (`T` toggles theme) in the footer.

---

## 6. ANIMATION (decent and quiet)

Principles: motion should explain, not decorate. If a user would not notice it was missing, it is probably right.

- Timing: 200–280ms for hovers, 500–700ms for entrances.
- Easing: `cubic-bezier(0.2, 0.7, 0.2, 1)` for entrances, `ease-out` for hovers.
- Movement distance: 12–20px max.

Allowed:

1. **Hero load**: name and subtext fade up with a 60ms stagger per line. Run once.
2. **Scroll reveal**: sections and project rows fade in and rise 16px once as they enter the viewport (IntersectionObserver, `threshold: 0.15`, unobserve after firing).
3. **Hairlines draw in**: section dividers scale from `scaleX(0)` to `scaleX(1)`, origin left, 700ms.
4. **Link hover**: underline slides in from the left, 220ms.
5. **Project row hover**: background shifts to `--ivory-2`, arrow icon moves 4px right, title stays put. No scale, no tilt, no shadow.
6. **Nav**: active section indicator updates on scroll with a short transition. Header gets its border after 8px scroll.
7. **Page transitions** (if multi-page): 250ms opacity crossfade only.
8. **Theme toggle**: 250ms color transition on background and text.

Not allowed: parallax, cursor followers, magnetic buttons, text scramble, particle backgrounds, 3D, auto-playing video, infinite marquee, bouncing, typewriter effects, scroll-jacking.

Must include:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Animate only `opacity` and `transform` where possible.

---

## 7. TECH STACK

Default (use unless I say otherwise):

- Next.js (App Router) + TypeScript + Tailwind CSS, content stored in a single `content.ts` (or `content.json`) file so I can edit text without touching components.
- Motion (`motion/react`) for entrance animation, or plain CSS + IntersectionObserver if you can do it cleaner.
- `next/font` for Geist and Geist Mono.
- Deploy target: Vercel.

If I ask for something simpler: one `index.html`, one `styles.css`, one `main.js`, no build step, same design.

Deliver:

- Full file tree first (short).
- Then every file in full, in separate code blocks with the path as a heading.
- A 5-line run and deploy note at the end.

---

## 8. PORTFOLIO BEST PRACTICES TO APPLY (from top developer sites and portfolio guides)

- Name, role, and a one-line intro are visible without scrolling.
- Fewer projects, better told. Three strong case studies beat twelve thumbnails.
- Each project says what problem it solved, what I did, and what changed. Screenshots alone are not a case study.
- Concrete details beat adjectives: numbers, stack, constraints, dates.
- Contact is reachable from every screen (header link plus footer).
- Mobile first: test layouts at 360px, 768px, 1280px, 1536px. Tap targets at least 44px.
- Performance: Lighthouse 95+ across the board. Images in AVIF or WebP with width and height set, lazy-loaded below the fold. No layout shift. No heavy JS libraries for effects.
- Accessibility: semantic landmarks (`header`, `main`, `section`, `footer`), one `h1`, visible focus rings (2px espresso outline with 3px offset), text contrast at least 4.5:1, alt text on every image, skip-to-content link.
- SEO and sharing: title, meta description, Open Graph image (ivory background, espresso name, mono role line), canonical URL, favicon (espresso monogram on ivory), `sitemap.xml`.
- Dark and light mode, with the user's choice remembered.
- No cookie banners or popups. If analytics are needed, use a privacy-friendly one and load it after interaction.

---

## 9. COPYWRITING: APPLY THE NO-AI-SLOP SKILL

All text on the site must pass the `no-ai-slop` skill by Peter Yang.

If your environment supports skills, install and run it:

```
Install the /no-ai-slop skill globally from https://github.com/petergyang/no-ai-slop
```

or

```
npx skills add petergyang/no-ai-slop --skill no-ai-slop --global --yes
```

Then run `/no-ai-slop` on every piece of copy (hero, about, project descriptions, case studies, microcopy, meta description) before finalizing.

If you cannot install or run it, apply these rules by hand.

Ban these patterns:

1. Binary contrasts: "It's not X. It's Y."
2. Throat-clearing openers: "Here's the thing," "Let me be clear," "In today's fast-paced world"
3. Faux-insight setups: "What nobody tells you," "The part everyone misses"
4. Colon reveals: "The best part: it learns."
5. Dramatic fragments: "That's it. That's the whole thing."
6. Superficial analysis: "highlighting a commitment to innovation"
7. Importance puffery: "pivotal moment," "a testament to," "game-changing"
8. Weasel attribution: "experts agree," "studies show"
9. Synonym cycling: calling the same thing agent, assistant, tool, and system in four sentences
10. Fake-profound endings: "The future isn't coming. It's already here."
11. Words to avoid: delve, leverage, unlock, seamless, robust, cutting-edge, passionate about, journey, landscape, tapestry, elevate, empower, synergy, innovative, world-class

Write like this:

- First person, plain, specific. "I built a retrieval pipeline that cut answer latency from 4s to 1.2s," not "I am passionate about building impactful AI solutions."
- Lead with the point. Active voice. Short sentences, with some variation in length.
- Concrete nouns, real numbers, real tools, real dates. If I did not give a number, do not invent one.
- Keep my own wording and quirks from the data I paste. Edit for clarity, not for polish. Do not smooth my voice into generic marketing English.
- No exclamation marks. No rhetorical questions. No taglines that sound like a slogan.
- After the copy pass, list in one short block what you changed.

---

## 10. DATA INTAKE

I will paste my data in the next message. Expect any of: name, role, location, bio, education, experience, projects (with links, stack, results), skills, publications, links, resume file, photo.

When it arrives:

1. Map it to the sections in section 5. Do not invent facts, metrics, companies, or testimonials.
2. If something is missing, insert a placeholder in `content.ts` and list the placeholders at the end.
3. Project order: strongest and most relevant first.
4. Photo (if any): square or 4:5, grayscale-friendly, displayed small in About, not in the hero.
5. Then build everything in one pass.

---

## 11. WHAT "DONE" LOOKS LIKE

- It looks like a hand-designed engineering portfolio, not a template.
- Only white, ivory, and espresso are visible anywhere (including focus states, selection, scrollbars, favicon, OG image).
- No gradients, no glow, no blur panels, no emojis.
- Typography does most of the work. Hairlines and whitespace do the rest.
- Motion is present but easy to miss.
- Copy is specific, plain, and sounds like one person.

---

## 12. SELF-CHECK BEFORE YOU ANSWER

Go through this list and fix failures silently:

- [ ] Any color outside the three-color system or its opacity tints?
- [ ] Any gradient, shadow glow, blur, or emoji?
- [ ] Any item from the "looks AI-generated" list in 2b?
- [ ] Any animation that is not on the allowed list in section 6? Reduced-motion block present?
- [ ] One `h1`, semantic landmarks, focus rings, alt text, contrast OK?
- [ ] Responsive at 360 / 768 / 1280?
- [ ] Every sentence passes the no-ai-slop rules? Any banned word left?
- [ ] Any invented number, client, or claim? Remove it.
- [ ] Files complete, no truncation, paths labeled?

When this file is loaded, reply with one line: `Ready. Send your data.` Then wait.
