# Project Instructions

## Design Authority

Before making any design or front-end changes, read:

AI-DESIGN-SYSTEM.md

AI-DESIGN-SYSTEM.md is the primary visual design and front-end authority for this project.

Follow it for:

- Art direction
- Layout
- Typography
- Photography
- Color
- Spacing
- Responsive design
- Motion
- Accessibility
- SEO
- Anti-AI design principles
- Legacy CMS compatibility
- CSS architecture
- JavaScript architecture

## Development Rules

Before coding:

1. Inspect the existing HTML.
2. Inspect the existing CSS.
3. Inspect the existing JavaScript.
4. Identify possible conflicts with Bootstrap and legacy CSS.
5. Perform a design audit.
6. Define the visual direction and layout strategy.
7. Then implement the changes.

Never blindly replace existing code.

## Legacy CMS

This project may contain Bootstrap and unknown legacy CSS.

Custom styles must be scoped under:

#et-event

All custom classes must use the:

et-

prefix.

Never:

- use !important
- modify body
- modify html
- use global selectors
- override Bootstrap globally

JavaScript must only operate inside:

#et-event

Use Vanilla JavaScript unless an existing dependency is required.

## Design Quality

Do not create generic AI-generated layouts.

Avoid excessive:

- cards
- rounded corners
- shadows
- gradients
- glassmorphism
- centered layouts
- equal-column grids
- repetitive sections
- decorative elements

Prefer:

- editorial composition
- asymmetric layouts
- intentional whitespace
- strong typography hierarchy
- cinematic photography
- visual rhythm
- restrained interaction
- brand-specific composition

Before delivering the implementation, perform an Anti-AI Design Review and Responsive Design Review.