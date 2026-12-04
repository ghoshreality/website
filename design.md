# Design system and UI/UX

## Visual direction
The source describes a premium, minimal editorial property advisory aesthetic. Warm off-white surfaces, charcoal text, muted gold accents, serif display headings, restrained borders, and architectural photography.

## Tokens and typography
Global CSS defines primary background #F3F1EB, secondary #EEECE5, white #FFFEFB, dark #20211F, primary text #242522, secondary text #77766F, accent #B5A276, light accent #D4C5A0, dark accent #8C7A55, border #DEDCD4, and medium border #C8C4BA.

Body/UI use Inter; headings use Cormorant Garamond with Georgia fallback. Eyebrows and buttons use small uppercase tracked text. Exact loaded font source is UNCONFIRMED; layout links Google Fonts preconnects but does not declare font stylesheet imports.

## Layout and spacing
The shared editorial container uses max-width 1320px and responsive inline padding clamp(1.25rem, 5vw, 2.5rem). Section vertical spacing tokens are 7rem and 4rem on small variants. Dividers are one-pixel token-colored lines. Buttons use dark filled, outline, or gold accent styles. Body text and key small labels were modestly increased for readability.

## Explore Bar / Sticky Morph Bar
- Hero Explore Bar is centered with max width 980px, white surface, border, and shadow; columns adapt at 900px and 600px.
- StickyMorphBar starts translated above viewport and appears after hero bottom passes 80px from viewport top.
- On desktop it shows the sticky Explore layer. Pointer entry or keyboard focus morphs to navigation; pointer exit or focus leaving returns after 120ms.
- On touch/smaller layouts (900px and below), desktop layers are hidden and a mobile trigger/menu and enquiry action are shown. Trigger toggles the drawer.
- Reduced motion is handled by global CSS. The explore grid currently has an inline flex style; changing it would be cleanup, not a new design requirement.

## CTA and footer transition
The footer component renders the full-width photographic CTA first, followed immediately by a normal-flow footer. The CTA uses a lighter two-layer matte gradient and a 36rem desktop minimum height (32rem on narrow screens). As the footer enters the viewport, Intersection Observer adds a reveal class; the footer content and divider rise/fade into view over 700ms while the footer remains in document flow. Unsupported browsers see the content without animation, and reduced-motion preferences disable the transition.

## Responsive behavior
Observed breakpoints include 900px and 600px in ExploreBar, 640px in enquiry form styles, and Tailwind utility breakpoints in components. No single breakpoint system is documented.

## Interaction and imagery
Image wrappers use subtle 1.04 hover scale; reveal classes use IntersectionObserver and reduced-motion overrides. Location and service cards use consistent 4:3 crops, and the about image uses a 4:5 portrait crop. Hero and property imagery are local under public/images. Crop/focal positions are component-specific. External design reference files are not present.

Property detail records can enable `clientReviewMode` to preserve the full page hierarchy while source material is pending. Neutral, labelled media placeholders use the intended image aspect ratios; they must not be replaced with unrelated marketing imagery.
