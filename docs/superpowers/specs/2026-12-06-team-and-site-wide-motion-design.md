# Team Section and Site-Wide Motion Design

**Date:** 2026-12-06

**Status:** Approved in conversation

**Surface:** `artifacts/mechzie` (Vite, React, Tailwind CSS, Wouter, Framer Motion)

## Purpose

Add a credible team section to the MechZie marketing site and give every route a restrained, premium motion pass. The work must support the product principles of calm, clarity, and trust: animation should orient visitors and provide feedback, never delay reading or interaction.

## Scope

Included:

- A responsive team section on the landing page with seven supplied team members
- Initial-based portrait placeholders that can later be replaced by real photos
- Team anchor links in the shared navbar and footer
- Coordinated entrance and interaction motion on the landing page
- Simple route and content entrances on Privacy Policy, Terms & Conditions, and the not-found page
- Reduced-motion behavior, mobile performance safeguards, and light/dark theme support

Excluded:

- Invented biographies, social links, credentials, or other team claims
- A CMS, backend, admin editor, or remote team-data fetch
- Continuous motion or animated backgrounds on legal pages
- Scroll blocking, scroll-jacking, autoplaying media, or heavy canvas/WebGL scenes
- Unrelated visual redesigns, copy changes, or refactors

## Team Content

Display members in this order:

| Name | Designation | Placeholder initials |
| --- | --- | --- |
| A.Ganesh | Founder | AG |
| Vignan Muraharirao | Co-Founder | VM |
| Ananth | CTO | A |
| Thrishank Chintham | Full Stack Developer | TC |
| Jyotish Kumar Borra | UI/UX Developer | JB |
| Sudarshan | Flutter Developer | S |
| Priya | Design Engineer | P |

Names and designations will be stored as typed local data in the team component or a small adjacent data module. There will be no runtime request for team data.

## Team Section Design

Create `src/components/Team.tsx` and render it after `SOSShowcase` and before the footer.

The section heading is **“The People Behind MechZie”**. Supporting copy will briefly introduce the people building the product without making unsupported claims. The section uses the existing container, spacing, display typography, divider, color tokens, and light/dark theme conventions.

Each card contains:

1. A fixed-aspect portrait area so content does not shift when real photos are added later
2. An initial-based placeholder on a subtle brand-tinted surface
3. The member’s name as the card heading
4. The member’s designation in muted text

Cards use a single-column layout on small screens, two columns on larger mobile/tablet widths, three columns on desktop, and a balanced four-column layout on wide screens. Rows should remain visually centered where practical; card heights and text alignment must stay consistent with long designations.

The portrait data model will allow an optional local image path and explicit initials. With no image path, the initials render. When photos arrive, they will live under `public/images/team/`, use descriptive alt text, lazy loading, asynchronous decoding, and a consistent object-fit crop. A failed image must fall back to initials rather than leaving a broken-image icon.

Add `team: "#team"` to `LINKS.anchors`. Reuse that value for navbar and footer links so desktop navigation, mobile navigation, scroll-spy, footer navigation, and direct `/#team` visits all reach the same section. Check that the additional navbar item does not crowd the desktop header at its breakpoint.

## Motion Architecture

Use the existing Framer Motion dependency and existing motion primitives in `src/components/ui/card-animations.tsx` wherever they fit. Add only the specific lightweight React Bits-style accents selected in the implementation plan as small local components, using MechZie design tokens; do not install a large animation suite for effects that Framer Motion and CSS already provide.

Motion code will be divided into clear responsibilities:

- **Shared reveal primitives:** consistent opacity/transform entrances, viewport triggering, stagger timing, and reduced-motion handling
- **Section-specific composition:** each landing section chooses its own reveal grouping and any decorative parallax without changing content or behavior
- **Team component:** owns team data, card layout, portrait fallback, and team-specific stagger/hover composition
- **Simple page entrance:** a small shared wrapper for legal and not-found routes, without continuous or scroll-driven effects

Animations will primarily use `transform` and `opacity`. Decorative layers must be `pointer-events: none`, must not affect layout, and must not obscure text or controls. Each entrance animation runs once, when its content first enters the viewport, and content remains readable if the animation does not run.

### Landing Page

- **Hero:** coordinate the existing headline, copy, CTA, and visual entrances; keep ambient motion subtle and decorative
- **Services, How It Works, Why MechZie, App Preview, and SOS:** use consistent section-header reveals and modest child staggering; decorative parallax is limited to nonessential visual elements on capable desktop layouts
- **Cards and buttons:** provide restrained hover/focus feedback without changing hit targets or causing layout shifts
- **Team:** stagger card entrances and use the existing spotlight/tilt language lightly; any portrait zoom remains inside a clipped portrait container
- **Navbar and footer:** preserve current navigation behavior while refining hover, active, and mobile-menu transitions

Only one prominent motion idea should compete for attention in a region. Existing animations that conflict with the shared timing or reduced-motion behavior will be consolidated rather than layered with duplicate effects.

### Legal and Not-Found Pages

Privacy Policy, Terms & Conditions, and the not-found page receive a short page/content entrance. Legal headings and body content must not animate line by line, and no perpetual background effects are permitted. Navigation, anchors, links, theme switching, and scrolling retain their current behavior.

## Reduced Motion and Responsiveness

Use Framer Motion’s reduced-motion support and the existing CSS reduced-motion rule consistently. When reduced motion is requested:

- Entrance content is immediately visible
- Parallax, tilt, floating, and nonessential transforms are disabled
- Smooth scripted scrolling yields to the user’s motion preference
- Navigation and interaction feedback remains understandable without movement

Disable tilt/parallax on touch-only or narrow layouts where it adds no value. Do not use hover as the only way to reveal names, designations, links, or controls.

## Error Handling and Graceful Degradation

- Missing or failed team photos render initials
- No JavaScript dependency is introduced for basic reading, navigation, or CTA operation
- Content has visible fallback styling and no permanent opacity-zero state
- Motion components tolerate missing optional decorative targets without throwing
- Anchor navigation still works when motion is disabled
- No team or animation failure may prevent the rest of a route from rendering

## Verification

Automated checks:

- Add focused regression coverage for team content/portrait fallback and shared motion behavior using the project’s test setup, without introducing a second test framework
- Run the app TypeScript check
- Run the production build
- Run lint if the existing workspace lint configuration supports this artifact

Manual/browser checks:

- All seven members appear once, in the approved order, with correct spelling and designations
- Team links work in desktop navigation, mobile navigation, footer navigation, and direct hash navigation
- Layout is checked at narrow mobile, tablet, desktop, and wide-desktop widths, including long designations
- Light and dark themes retain readable contrast and visible card boundaries
- Reduced-motion mode removes nonessential movement and leaves all content visible
- Keyboard focus and mobile tap targets remain usable
- Privacy, Terms, and not-found routes render and navigate normally
- Hero and primary CTAs remain immediately usable; no animation blocks scrolling or clicks
- No horizontal overflow, layout shift, broken images, or new console errors are introduced

## Acceptance Criteria

The work is complete when the team section is present with all seven approved records and initials placeholders, Team navigation works everywhere the shared navigation appears, every route has the approved restrained motion treatment, reduced-motion and mobile behavior are respected, existing content and functionality are preserved, and the relevant automated and manual checks pass.
