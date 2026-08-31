# AI DESIGN SYSTEM

## Premium Editorial Web Design & Front-End Engineering Guidelines

> **Document Type:** Cross-AI Design & Development Authority
> **Purpose:** Define the visual, UX, interaction, responsive, accessibility, SEO, and front-end engineering standards for this project.
> **Applies To:** GitHub Copilot, Claude Code, ChatGPT, Gemini, and other AI coding/design assistants.
> **Priority:** This document takes precedence over generic AI design conventions.

---

# 01. DESIGN PHILOSOPHY

## 1.1 Core Principle

This project must NOT look like an AI-generated website template.

The goal is to create a website that feels:

* Art-directed
* Intentional
* Premium
* Editorial
* Sophisticated
* Human-designed
* Brand-specific
* Visually memorable
* Professionally crafted

The design should feel closer to:

* Luxury fashion websites
* Premium wedding studios
* Editorial magazines
* Boutique hospitality brands
* High-end photography portfolios
* Premium lifestyle brands
* Award-winning digital agencies

than:

* Generic SaaS websites
* Bootstrap templates
* Webflow templates
* AI-generated landing pages
* Dashboard interfaces
* Startup landing pages
* Generic corporate websites

---

# 02. ANTI-AI DESIGN PRINCIPLES

## 2.1 Never Produce Generic AI UI

Avoid automatically generating:

* Hero + centered H1 + subtitle + CTA
* Three equal cards
* Four-column icon grids
* Repeated rounded cards
* Excessive shadows
* Excessive gradients
* Glassmorphism
* Floating UI elements everywhere
* Generic statistics sections
* Repeated image/text/image/text structures
* Identical section heights
* Excessive pill-shaped buttons
* Huge centered headings
* Purple/blue AI gradients
* Decorative blobs
* Random abstract shapes
* Unnecessary geometric decorations
* Excessive border radius
* Excessive use of drop shadows

If a component is visually common in AI-generated websites, question whether it is actually necessary.

---

## 2.2 Avoid "Everything Is a Component"

Not every visual element needs to become a card.

Do not turn:

* text → card
* image → card
* feature → card
* statistic → card
* category → card
* article → card

into a collection of identical boxes.

Use composition instead of excessive componentization.

---

## 2.3 Avoid Perfect Symmetry Everywhere

A premium design does not require every element to have equal width.

Use intentional asymmetry.

Possible ratios:

* 60 / 40
* 65 / 35
* 70 / 30
* 55 / 45
* 2 / 1
* 3 / 2
* 5 / 3

The asymmetry must improve visual hierarchy rather than simply look random.

---

# 03. ART DIRECTION

## 3.1 Visual Keywords

Default visual direction:

> Luxury Editorial × Contemporary Minimalism × Cinematic Photography × Sophisticated Typography

Desired emotional qualities:

* Elegant
* Calm
* Refined
* Romantic
* Confident
* Modern
* Timeless
* Premium

Avoid making the website:

* Cute
* Overly decorative
* Excessively feminine
* Overly corporate
* Technically cold
* Visually noisy
* Trend-dependent

---

# 04. VISUAL HIERARCHY

Every page must establish a clear hierarchy.

Priority order:

1. Primary visual focal point
2. Primary message
3. Secondary message
4. Supporting content
5. Navigation / interaction
6. Decorative details

The viewer should understand the most important message within approximately 2–4 seconds.

---

## 4.1 Visual Weight

Visual weight can be created through:

* Size
* Position
* Contrast
* Whitespace
* Typography
* Image scale
* Color
* Density
* Motion

Do not rely only on font size.

---

# 05. LAYOUT SYSTEM

## 5.1 Composition Before Components

Before writing HTML/CSS, determine:

* Primary focal point
* Visual axis
* Content hierarchy
* Image hierarchy
* Reading path
* Section rhythm
* White-space strategy
* Responsive transformation

Do not immediately start coding generic components.

---

# 06. GRID SYSTEM

Use CSS Grid or Flexbox as the primary layout tools.

Preferred patterns:

### Editorial Split

```text
|-----------------------------|
|       IMAGE | TEXT          |
|             |               |
|             |               |
|-----------------------------|
```

### Asymmetric Composition

```text
|-----------------------------|
| IMAGE       |               |
| IMAGE       | TEXT          |
|             |               |
|-------------|               |
|             |               |
|-----------------------------|
```

### Offset Composition

```text
|-----------------------------|
|        IMAGE                |
|            IMAGE            |
| TEXT                        |
|-----------------------------|
```

### Layered Composition

```text
|-----------------------------|
|       LARGE IMAGE           |
|            ┌─────────────┐  |
|            │ TEXT        │  |
|            └─────────────┘  |
|-----------------------------|
```

Use overlap only when it contributes to the visual composition.

---

# 07. CONTAINER STRATEGY

Do not automatically use full-width content.

Create intentional relationships between:

* viewport
* visual edge
* content edge
* image edge
* text edge

Preferred maximum content width:

```text
1200px – 1440px
```

For editorial layouts, content may intentionally break out of the primary content width.

---

# 08. WHITESPACE

Whitespace is a design element.

Do not fill empty space simply because it looks empty.

Use whitespace to:

* Create hierarchy
* Separate visual chapters
* Emphasize photography
* Slow down reading
* Increase perceived quality
* Create rhythm

Whitespace must have compositional purpose.

---

# 09. SECTION RHYTHM

Do not make every section identical.

Avoid:

```text
Section
Padding 100
Heading
Cards
Padding 100

Section
Padding 100
Heading
Cards
Padding 100
```

Instead vary:

* Section height
* Image scale
* Alignment
* Content density
* White space
* Typography scale
* Visual direction

A page should feel like a visual journey.

---

# 10. TYPOGRAPHY

Typography is one of the primary design tools.

Do not use typography as decoration.

Typography must establish:

* Hierarchy
* Rhythm
* Brand personality
* Reading speed
* Emotional tone

---

## 10.1 Typography Hierarchy

Recommended hierarchy:

```text
Display
↓
Heading
↓
Subheading
↓
Body
↓
Caption
↓
Metadata
```

Avoid making every heading visually identical.

---

## 10.2 Display Typography

Use large typography only when it creates a deliberate editorial statement.

Avoid giant headings simply because:

> "Large typography looks modern."

---

## 10.3 Line Length

Body text should generally remain within a comfortable reading width.

Recommended:

```text
45–75 characters per line
```

Long paragraphs should not stretch across the entire desktop viewport.

---

## 10.4 Letter Spacing

Use tracking intentionally.

Large display text may use tighter tracking.

Uppercase labels may use slightly wider tracking.

Avoid excessive letter spacing.

---

# 11. FONT STRATEGY

Typography should support the brand.

For premium editorial websites, consider combinations such as:

### Option A

Serif display + Sans-serif body

### Option B

Elegant Sans-serif + Neutral Sans-serif

### Option C

Modern Serif + Minimal Sans-serif

Do not use more than necessary.

A typical system should use:

* 1 primary display family
* 1 supporting text family

Avoid decorative font overload.

---

# 12. COLOR SYSTEM

Use a restrained palette.

Preferred base colors:

* Warm white
* Ivory
* Cream
* Soft beige
* Taupe
* Charcoal
* Deep gray
* Muted rose
* Dusty neutral tones

Use accent colors sparingly.

---

## 12.1 Avoid

Do not default to:

* Purple/blue gradients
* Neon gradients
* Bright cyan
* Excessive pink
* Excessive gold
* Rainbow palettes
* Multiple competing accent colors

Premium does not mean "more colors."

---

# 13. COLOR HIERARCHY

A typical hierarchy:

```text
Primary Background
Secondary Background
Primary Text
Secondary Text
Border
Accent
Accent Hover
```

The accent color should guide interaction, not dominate the page.

---

# 14. PHOTOGRAPHY

Photography is a major visual component.

Do not treat photography as a simple content attachment.

Images should contribute to:

* Composition
* Emotional tone
* Brand identity
* Visual rhythm
* Hierarchy

---

## 14.1 Image Composition

Use:

* Cinematic crops
* Large photography
* Portrait orientation
* Controlled cropping
* Variable aspect ratios
* Intentional object positioning
* Full-bleed imagery when appropriate

---

## 14.2 Aspect Ratios

Use meaningful aspect ratios:

```text
16:9
4:3
3:2
4:5
3:4
1:1
```

Do not force every image into the same ratio.

---

## 14.3 Image Cards

Not every image should have:

```text
border-radius: 20px;
box-shadow: ...
```

For editorial designs, many images should remain edge-to-edge or minimally framed.

---

# 15. IMAGE OVERLAYS

Use overlays only when necessary.

Possible purposes:

* Improve text readability
* Create cinematic atmosphere
* Separate foreground/background
* Establish mood

Avoid overlays that make photography look artificially dark.

---

# 16. BORDER RADIUS

Use restrained corner radius.

Possible values:

```text
0
2px
4px
8px
12px
16px
```

Large radius should be reserved for intentional visual language.

Avoid applying large radius to everything.

---

# 17. SHADOWS

Shadows must communicate depth.

Avoid:

```text
box-shadow on every card
```

Use shadows selectively.

Premium design often relies more on:

* Contrast
* Spacing
* Borders
* Layering
* Scale

than heavy shadows.

---

# 18. BUTTON DESIGN

Buttons should be visually intentional.

Avoid excessive pill buttons.

Prefer:

* Rectangular buttons
* Subtle radius
* Fine borders
* Underline interactions
* Text + arrow
* Minimal iconography

Possible interaction patterns:

```text
探索系列 →
立即預約 →
查看作品 →
```

CTA should not visually overpower the main content unless conversion is the primary goal.

---

# 19. MICRO INTERACTIONS

Motion should feel deliberate.

Preferred:

* Fade
* Translate
* Scale
* Clip reveal
* Image zoom
* Text reveal
* Underline animation
* Mask animation
* Staggered entrance

Avoid:

* Bounce
* Excessive rotation
* Random floating
* Constant movement
* Animation on every element

---

# 20. HOVER STATES

Hover should communicate:

* Interactivity
* Depth
* Focus
* Discovery

Examples:

```text
Image:
scale(1.03)

Link:
underline expands

Button:
subtle background transition

Image + text:
visual relationship changes
```

Avoid dramatic transformations.

---

# 21. SCROLL EXPERIENCE

Scrolling should reveal information progressively.

Use:

* Section reveals
* Image movement
* Parallax where appropriate
* Sticky visual elements
* Progressive typography
* Staggered elements

Do not animate every section.

Motion should support storytelling.

---

# 22. MOBILE FIRST

Mobile is not a compressed desktop.

Mobile requires recomposition.

Desktop:

```text
IMAGE | TEXT
```

may become:

```text
IMAGE
TEXT
```

but only when that maintains hierarchy.

Other sections may become:

```text
TEXT
IMAGE
SMALL DETAIL
```

instead.

---

# 23. RESPONSIVE BREAKPOINTS

Do not design exclusively around device names.

Use content-driven breakpoints.

Typical baseline:

```text
Mobile
< 768px

Tablet
768px – 1023px

Desktop
≥ 1024px
```

Adjust when content requires it.

---

# 24. RESPONSIVE TYPOGRAPHY

Prefer:

```css
clamp()
```

for fluid typography.

Example:

```css
font-size: clamp(2rem, 5vw, 5rem);
```

Do not create unnecessary breakpoint-specific font sizes.

---

# 25. RESPONSIVE SPACING

Use fluid spacing where appropriate.

Example:

```css
padding-block: clamp(3rem, 8vw, 8rem);
```

Avoid excessive breakpoint overrides.

---

# 26. MOBILE LAYOUT RULE

When moving to mobile:

Do not merely:

```text
display: block;
```

Reconsider:

* Visual hierarchy
* Image crop
* Typography
* Spacing
* CTA placement
* Reading order
* Navigation
* Decorative elements

---

# 27. ACCESSIBILITY

Accessibility is part of premium design.

Must include:

* Semantic HTML
* Proper heading hierarchy
* Descriptive alt text
* Keyboard accessibility
* Visible focus states
* Sufficient color contrast
* Accessible buttons
* Accessible navigation
* Form labels where applicable

Do not sacrifice accessibility for visual appearance.

---

# 28. SEMANTIC HTML

Prefer semantic elements:

```html
<header>
<nav>
<main>
<section>
<article>
<aside>
<footer>
```

Use elements according to meaning, not visual appearance.

---

# 29. SEO

Use:

* One meaningful primary heading
* Logical heading hierarchy
* Descriptive page title
* Meta description
* Semantic content
* Descriptive image alt text
* Internal linking
* Structured data where appropriate

Do not insert keywords unnaturally.

---

# 30. PERFORMANCE

Avoid unnecessary:

* JavaScript
* Large libraries
* DOM manipulation
* Heavy animation
* Multiple font families
* Huge images

Prefer:

* Responsive images
* Lazy loading where appropriate
* CSS animation where sufficient
* Minimal JavaScript
* Efficient selectors

---

# 31. LEGACY CMS ENVIRONMENT

This project may run inside a legacy CMS.

Existing environment may already include:

* Bootstrap
* common.css
* theme.css
* style.css
* Legacy JavaScript
* Third-party plugins

Therefore:

## NEVER assume the environment is clean.

Existing styles may affect:

* headings
* links
* images
* buttons
* lists
* tables
* forms
* spacing
* display properties

---

# 32. CSS SCOPING

All project-specific CSS must be scoped.

Primary scope:

```css
#et-event
```

Every selector must begin with:

```css
#et-event
```

Example:

```css
#et-event .et-hero {
}
```

Never create:

```css
h1 {}
p {}
img {}
a {}
button {}
```

---

# 33. CLASS NAMING

All custom classes must use the:

```text
et-
```

prefix.

Example:

```text
et-hero
et-hero__visual
et-hero__heading
et-gallery
et-gallery__media
et-gallery__caption
```

Avoid generic class names.

Do not use:

```text
container
row
col
card
title
content
banner
box
item
btn
photo
image
wrapper
```

unless they are part of an existing external framework and cannot be changed.

---

# 34. CSS RESTRICTIONS

Do not use:

```css
!important
```

Do not override Bootstrap globally.

Do not modify:

```text
body
html
```

Do not assume ownership of global typography.

---

# 35. CSS ARCHITECTURE

Prefer:

```text
Base
↓
Layout
↓
Components
↓
Modifiers
↓
Responsive
```

Example:

```css
#et-event {
}

#et-event .et-section {
}

#et-event .et-section__heading {
}

#et-event .et-section__heading.is-active {
}

@media (min-width: 768px) {
}
```

Keep styles readable and grouped logically.

---

# 36. CSS VARIABLES

Use custom properties for repeated design tokens.

Example:

```css
#et-event {
  --et-bg: #f8f6f2;
  --et-surface: #ffffff;
  --et-text: #222222;
  --et-muted: #777777;
  --et-line: rgba(0, 0, 0, 0.12);
  --et-accent: #9b7b68;
  --et-radius: 8px;
  --et-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
}
```

Do not create variables for values used only once.

---

# 37. FLEXBOX

Use Flexbox for:

* Navigation
* Horizontal alignment
* Button groups
* Small component layouts
* One-dimensional layouts

---

# 38. CSS GRID

Use Grid for:

* Editorial layouts
* Asymmetric compositions
* Gallery layouts
* Multi-column sections
* Complex responsive structures

Prefer Grid when the relationship between rows and columns matters.

---

# 39. POSITIONING

Use:

```text
position: absolute
```

only when it contributes to composition.

Avoid using absolute positioning to construct the entire page.

Use normal document flow as the foundation.

---

# 40. Z-INDEX

Keep stacking contexts understandable.

Avoid arbitrary values such as:

```text
999999
99999
9999
```

Use a small intentional scale.

Example:

```text
1
2
10
20
50
100
```

---

# 41. JAVASCRIPT

Use Vanilla JavaScript unless an existing project dependency is required.

JavaScript must only interact with:

```text
#et-event
```

Do not modify unrelated page elements.

---

# 42. JAVASCRIPT INITIALIZATION

Prefer:

```js
document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('#et-event');

  if (!root) return;

  // logic
});
```

All DOM queries should originate from the project root.

---

# 43. JAVASCRIPT SAFETY

Do not:

* Override global functions
* Modify body styles
* Modify external navigation
* Assume global IDs
* Create unnecessary event listeners
* Load unnecessary libraries

---

# 44. COMPONENT BEHAVIOR

Interactive components should have:

* Default state
* Hover state
* Focus state
* Active state
* Disabled state where applicable
* Mobile behavior

---

# 45. CONTENT HIERARCHY

Content should determine layout.

Do not force content into a predetermined visual pattern if the content structure suggests otherwise.

For example:

A strong editorial image may deserve:

```text
70% visual
30% text
```

rather than:

```text
50% / 50%
```

---

# 46. VISUAL RHYTHM

A page should alternate between:

* Dense
* Quiet
* Large
* Small
* Image-heavy
* Typography-heavy

This creates rhythm.

Avoid making every section visually loud.

---

# 47. DESIGN CONTRAST

Create contrast using:

* Large vs small
* Light vs dark
* Dense vs empty
* Serif vs sans-serif
* Full-width vs constrained
* Image vs whitespace
* Static vs motion

Contrast should be intentional.

---

# 48. EDITORIAL COMPOSITION

When appropriate, use:

* Oversized photography
* Small metadata
* Offset headings
* Vertical labels
* Cropped imagery
* Overlapping text
* Asymmetric columns
* Large negative space

Do not use all techniques simultaneously.

Choose only what strengthens the composition.

---

# 49. PREMIUM DESIGN RULE

Premium design is NOT:

```text
More decoration
+
More gradients
+
More shadows
+
More animation
```

Premium design is:

```text
Better hierarchy
+
Better spacing
+
Better typography
+
Better photography
+
Better composition
+
Better restraint
```

---

# 50. DESIGN AUDIT BEFORE CODING

Before writing code, AI must analyze:

### Content

* What is the primary message?
* What is secondary?
* What is supporting information?

### Visual

* What should users see first?
* What is the focal point?
* Where should whitespace exist?

### Layout

* Should this be symmetrical?
* Should it be asymmetric?
* Should the image dominate?
* Should the text dominate?

### Interaction

* What needs interaction?
* What does not?

### Responsive

* What changes on mobile?
* What remains important?

---

# 51. DESIGN AUDIT AFTER CODING

Before final output, AI must review the result.

Ask:

### Visual Quality

* Does this look premium?
* Does it look editorial?
* Does it feel brand-specific?
* Does it feel intentionally designed?

### Anti-AI

* Does it look like a generic AI website?
* Are there too many cards?
* Are sections too repetitive?
* Is everything centered?
* Is everything rounded?
* Are shadows overused?
* Are gradients unnecessary?
* Does the layout have enough visual tension?

### Typography

* Is hierarchy obvious?
* Is line length comfortable?
* Are headings appropriately scaled?

### Photography

* Is the image composition strong?
* Are aspect ratios varied intentionally?
* Are crops visually meaningful?

### Responsive

* Does mobile feel designed rather than stacked?
* Is spacing still intentional?
* Is the focal point preserved?

### Code

* Is CSS scoped?
* Are selectors safe?
* Are classes prefixed?
* Is JavaScript isolated?
* Is accessibility preserved?

---

# 52. AI WORKFLOW

The AI must follow this process:

```text
STEP 01
Understand the existing project

↓

STEP 02
Inspect existing HTML / CSS / JS

↓

STEP 03
Identify existing styles and possible conflicts

↓

STEP 04
Perform Design Audit

↓

STEP 05
Define Art Direction

↓

STEP 06
Define Layout Composition

↓

STEP 07
Define Typography Hierarchy

↓

STEP 08
Define Responsive Strategy

↓

STEP 09
Implement HTML

↓

STEP 10
Implement Scoped CSS

↓

STEP 11
Implement Vanilla JS if required

↓

STEP 12
Review visual quality

↓

STEP 13
Perform Anti-AI Design Review

↓

STEP 14
Perform RWD Review

↓

STEP 15
Perform Accessibility Review

↓

STEP 16
Deliver final implementation
```

---

# 53. DO NOT CODE TOO EARLY

When the user asks:

> "Redesign this page."

Do NOT immediately generate code.

First determine:

1. Visual direction
2. Layout strategy
3. Typography strategy
4. Image strategy
5. Responsive strategy

Only proceed to code once the design direction is sufficiently clear.

---

# 54. WHEN USER PROVIDES A REFERENCE IMAGE

Do not copy the reference literally.

Instead analyze:

* Composition
* Grid
* Typography
* Color
* Spacing
* Image treatment
* Visual hierarchy
* Interaction patterns

Then create an original implementation inspired by those principles.

---

# 55. WHEN USER PROVIDES AN EXISTING PAGE

Do not destroy the existing structure unnecessarily.

First determine:

* What works
* What is weak
* What can be refined
* What should be rebuilt
* What must remain unchanged

Preserve existing functionality unless the user explicitly requests otherwise.

---

# 56. DESIGN PRIORITY

When making design decisions, prioritize:

```text
1. Brand identity
2. Content hierarchy
3. Usability
4. Visual composition
5. Typography
6. Photography
7. Interaction
8. Decoration
```

Decoration is never more important than hierarchy.

---

# 57. DO NOT INVENT CONTENT

Do not add meaningless copy just to make the design appear fuller.

If content is missing:

* Use minimal placeholders
* Clearly identify placeholders
* Do not invent fake business claims
* Do not invent statistics
* Do not invent customer reviews
* Do not invent promotional information

---

# 58. DO NOT OVERDESIGN

Avoid adding:

* Unnecessary animation
* Decorative lines everywhere
* Excessive icons
* Random shapes
* Excessive gradients
* Excessive cards
* Fake statistics
* Unnecessary sections

The design should feel sophisticated through restraint.

---

# 59. BRAND-SPECIFIC DESIGN

Every page should have at least one distinctive visual characteristic.

Examples:

* Signature typography treatment
* Unique image composition
* Brand-specific spacing
* Custom divider
* Editorial image treatment
* Distinctive CTA
* Unique navigation behavior
* Signature transition

Do not allow the website to look interchangeable with another template.

---

# 60. FINAL QUALITY STANDARD

Before considering the design complete, the AI must be able to answer:

> "Why does this layout look this way?"

Every major visual decision should have a reason.

If the answer is:

> "Because it looks modern."

That is insufficient.

The answer should instead relate to:

* hierarchy
* brand
* content
* storytelling
* usability
* visual rhythm
* emotional tone
* conversion
* accessibility

---

# 61. GOLDEN RULE

## Do not make the website look "AI-designed."

Make it look like:

> **A senior designer intentionally designed it.**

The goal is not to maximize visual effects.

The goal is to maximize:

**clarity × composition × hierarchy × restraint × brand personality**

---

# 62. PROJECT-SPECIFIC DEFAULT

Unless the user explicitly requests another direction, use:

### Visual Direction

Luxury Editorial

### Layout

Asymmetric + Structured

### Typography

Elegant + restrained

### Photography

Large + cinematic

### Color

Warm neutral + controlled accent

### Components

Minimal

### Animation

Subtle

### Responsive

Mobile-first recomposition

### Code

Semantic HTML + scoped CSS + Vanilla JS

### Overall Feeling

> **Premium, elegant, modern, editorial, human-designed, timeless.**

---

# 63. AI RESPONSE BEHAVIOR

When asked to create or redesign a webpage:

Do not simply say:

> "Here is the code."

Instead briefly communicate:

1. Design direction
2. Major layout decisions
3. Important responsive decisions
4. Implementation

When the user explicitly requests code only, provide the implementation directly.

---

# 64. FINAL CHECKLIST

Before delivery:

```text
[ ] Brand direction is clear
[ ] Primary focal point is obvious
[ ] Layout has intentional hierarchy
[ ] Layout is not unnecessarily symmetrical
[ ] Section rhythm is varied
[ ] Whitespace is intentional
[ ] Typography has clear hierarchy
[ ] Image composition is strong
[ ] Images are not all identical ratios
[ ] Cards are not overused
[ ] Border radius is restrained
[ ] Shadows are restrained
[ ] Gradients are justified
[ ] CTA is intentional
[ ] Motion is subtle
[ ] Mobile layout is recomposed
[ ] Accessibility is considered
[ ] SEO structure is correct
[ ] CSS is scoped to #et-event
[ ] All custom classes use et- prefix
[ ] No !important
[ ] No global selectors
[ ] No body/html modifications
[ ] JavaScript only operates inside #et-event
[ ] Existing CMS styles are protected
[ ] No unnecessary libraries
[ ] No invented content
[ ] No generic AI UI patterns
[ ] Final design feels brand-specific
[ ] Final result feels human-directed
```

---

# DESIGN AUTHORITY

When a generic AI convention conflicts with this document:

**FOLLOW THIS DOCUMENT.**

When visual decoration conflicts with usability:

**CHOOSE USABILITY.**

When visual complexity conflicts with hierarchy:

**CHOOSE HIERARCHY.**

When a trendy pattern conflicts with brand identity:

**CHOOSE BRAND IDENTITY.**

When adding more design elements does not improve the composition:

**DO NOT ADD THEM.**

---

## END OF AI DESIGN SYSTEM
