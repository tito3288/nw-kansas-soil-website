# NW Kansas Soil — Design Blueprint

## Overall direction & vibe

This design conveys trust, rootedness, and modern agricultural professionalism for a local soil amendment service targeting Northwest Kansas producers. The aesthetic blends rustic earth tones with crisp, bold typography and clean glassmorphic cards to feel both grounded and forward-thinking. The mood is confident yet approachable, emphasizing field-level expertise and measurable results.

## Section-by-section breakdown

### Header
Fixed navigation bar with dark background (#17130d at 90% opacity) and backdrop blur for a frosted-glass effect. Left-aligned logo (max height 12–16 on desktop). Right-aligned horizontal nav on desktop with uppercase, wide-tracked links in muted white; green CTA button. Mobile: hamburger menu (three horizontal lines) toggles a dropdown panel below the header with stacked links.

### Hero
Full-height section with a subtle grain texture overlay (radial-gradient dot pattern, 4px grid). Desktop layout is two-column: left column contains a small pill badge (green glow, uppercase, with a dot indicator), massive serif headline with mixed styling (italic emphasis on "Grow," outlined stroke on "Yields"), body copy in muted white, and two CTA buttons (primary green solid, secondary outlined). Right column displays three stacked stat cards with glassmorphic styling (white/10 background, border, backdrop blur), right-aligned text, large serif numerals in green, and small uppercase labels. A large skewed overlay panel (#243019 with green border) anchors the right half on desktop, adding depth. Mobile stacks vertically. All content uses a reveal-on-scroll animation (opacity 0 → 1, translateY 22px → 0).

### About
Dark brown background (#22180f). Three-column grid on desktop: left column has a small green label and serif heading; right two columns merge into a large cream-colored card (#f7f0e5) with dark text, containing a paragraph and two smaller nested cards (slightly darker cream, #e8dcc9) displaying contact info for Paul and Tyler. Mobile stacks all elements. Reveal animations apply.

### Benefits
Dark background matching body. Serif heading, followed by a three-column grid of bordered cards (white/10 background, white/5 fill) with green bold titles and muted body text. Below the grid: a row of crop tags styled as outlined pills (green border, light green text). Reveal animations on cards.

### Process
Cream background (#f7f0e5), dark text. Serif heading, then a four-column grid of white cards with rounded corners. Each card shows a step number in green, bold label, and description. Mobile stacks into single column. Reveal animations.

### Results
Dark background. Two-column grid: left has serif heading and a testimonial quote in muted text; right has a 2×2 grid of stat cards, one solid green (#0d9846), one glassmorphic (white/10), both with large serif numbers and labels.

### Contact / CTA
Two-column layout inside a large rounded container (2rem radius). Left column: solid green background (#0d9846), white text, serif heading, description, and a dark CTA button linking to phone. Right column: cream background (#f7f0e5), contains a form with rounded input fields, textarea, and green submit button. Mobile stacks vertically.

### Footer
Dark background with top border (white/10). Horizontal flex layout: logo on left, copyright text on right. Muted white text. Mobile stacks.

## Typography

**Heading font:** Playfair Display (serif), weights 700 and 900. Used for all large headlines and stat numbers. Creates editorial, high-impact moments.

**Body font:** Inter (sans-serif), weights 400, 600, 700, 800. Used for navigation, body copy, labels, buttons, and smaller UI elements.

**Sizing approach:** Hero headline is 5xl–8xl depending on breakpoint (approx 48–96px). Section headings are 4xl–6xl (36–60px). Body text is base to lg (16–18px). Labels and tags are xs to sm (12–14px).

**Weight choices:** Headings use 700–900. Body uses 400 for paragraphs, 600–700 for labels and links, 800 for emphasized buttons.

**Notable treatments:** Uppercase labels use extreme letter-spacing (.25em tracking). Navigation links also use wide tracking. Hero headline uses mixed italic, color (#69b34c green), and text-stroke (1px outline on transparent fill) for "Yields."

## Color palette

- **Primary green:** #0d9846 — CTA buttons, solid backgrounds, key accents
- **Light green / accent:** #75bd56, #69b34c, #8dd36a, #6bb94e — highlights, stat numbers, borders, pill badges (range used for depth)
- **Background dark:** #17130d — main body background, header, footer
- **Surface dark brown:** #22180f, #243019 — section backgrounds, overlays
- **Cream / light surface:** #f7f0e5 — cards, form backgrounds, high-contrast sections
- **Cream darker:** #e8dcc9 — nested cards, subtle depth on light sections
- **Muted green text:** #cfe9bf — used on crop tags
- **Foreground light:** #f7f0e5 — primary text on dark
- **Foreground muted:** white at 60–75% opacity — secondary text, labels
- **Borders:** white at 10–20% opacity — card borders, header border, dividers
- **Glassmorphic fills:** white at 5–10% opacity — card backgrounds with blur

## Spacing & layout

**Container:** max-w-7xl (1280px) with horizontal padding of 1rem (px-4).

**Vertical rhythm:** Sections use py-20 (5rem / 80px top and bottom). Hero uses py-16 to py-24. Internal spacing between elements: mt-3, mt-5, mt-8, mt-10 (0.75rem to 2.5rem).

**Grid:** CSS Grid used throughout. Hero is lg:grid-cols-[1.1fr_.9fr] (asymmetric). About is lg:grid-cols-3. Benefits is md:grid-cols-3. Process is md:grid-cols-4. Results and Contact are lg:grid-cols-2. Gaps are typically gap-4, gap-5, or gap-8 (1–2rem).

**Breakpoints inferred:** Mobile-first. `md:` activates around 768px. `lg:` activates around 1024px. Navigation switches from hamburger to horizontal at `md:`. Grid columns collapse to single column below breakpoints.

**Border radius:** Cards use rounded-2xl and rounded-3xl (1rem and 1.5rem). Buttons and inputs use rounded-lg and rounded-xl (0.5rem and 0.75rem). Pills use rounded-full. Contact section container uses rounded-[2rem].

## Unique visual treatments

**Grain texture:** A radial-gradient dot pattern (white at 7% opacity, 1px dots on 4px grid) applied to the hero section via a `.grain` utility class. Adds organic, tactile quality.

**Glassmorphism:** Stat cards and some feature cards use `bg-white/10`, `border border-white/15`, and `backdrop-blur` for a frosted-glass effect over dark backgrounds.

**Skewed overlay panel:** In the hero, a large panel on the right half uses `skew-x-[-7deg]` transform, a dark green-tinted background, and a left border to create angular depth. Hidden on mobile, visible on lg breakpoints.

**Text stroke on headline:** The word "Yields" in the hero uses `text-transparent` fill with `[-webkit-text-stroke:1px_#8dd36a]` to create an outlined effect.

**Pill badge:** Small indicator with a glowing green dot (`h-2 w-2 rounded-full bg-[#0d9846]`) inside a rounded-full bordered container with green tinted background.

**Reveal animation:** All `.reveal` elements start with opacity 0 and translateY(22px), then transition over 0.7s to opacity 1 and translateY(0) when they enter viewport (using IntersectionObserver with 12% threshold).

**Button shadows:** Primary CTA uses `shadow-xl shadow-green-950/40` for depth.

**Color transitions in stat numbers:** Different shades of green (#75bd56, #69b34c, #8dd36a) are used across stats and accents to create subtle variation and visual interest without breaking cohesion.