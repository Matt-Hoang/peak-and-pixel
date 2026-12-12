# CSS Fundamentals

## Overview

CSS (Cascading Style Sheets) is a stylesheet language used to control the presentation and layout of HTML documents.

While HTML defines the structure and meaning of content, CSS determines how that content looks and how it is arranged on a webpage.

CSS can control:

- Colors and backgrounds
- Fonts and typography
- Spacing and sizing
- Layout and positioning
- Responsive behavior
- Animations and transitions
- Visual accessibility

This lesson covers the core CSS concepts needed to create responsive, accessible, and maintainable websites.

---

## 1. CSS Syntax and Selectors

### CSS Rules

A CSS rule consists of a selector and a declaration block.

```css
h1 {
  color: green;
  font-size: 32px;
}
```

- `h1` is the selector.
- `color` and `font-size` are properties.
- `green` and `32px` are values.
- Each property-value pair is a declaration.

### Common Selectors

| Selector     | Example    | Purpose                                          |
| ------------ | ---------- | ------------------------------------------------ |
| Element      | `h1`       | Selects all elements of that type                |
| Class        | `.card`    | Selects elements with a specific class           |
| ID           | `#header`  | Selects an element with a specific ID            |
| Descendant   | `.card h2` | Selects matching elements inside another element |
| Pseudo-class | `a:hover`  | Selects an element in a particular state         |

**Best practice:** Classes are generally preferred for styling because they are reusable and easier to maintain.

---

## 2. The CSS Cascade and Specificity

The CSS cascade determines which styles take priority when multiple rules apply to the same element.

### Specificity

Specificity determines which selector has greater priority.

A simplified specificity order is:

1. ID selectors
2. Class selectors, attributes, and pseudo-classes
3. Element selectors and pseudo-elements

Examples:

```css
h2 {
  color: green;
}

.card-title {
  color: blue;
}

#main-title {
  color: red;
}
```

If all three selectors target the same heading, the ID selector has the highest specificity.

Specificity can be represented using three values:

| Selector   | Specificity |
| ---------- | ----------- |
| `h1`       | 0-0-1       |
| `.title`   | 0-1-0       |
| `#title`   | 1-0-0       |
| `.card h2` | 0-1-1       |

When two declarations have equal specificity, the later declaration generally takes precedence.

**Best practices:**

- Avoid unnecessarily complicated selectors.
- Use classes for reusable styling.
- Avoid relying on `!important` to resolve styling conflicts.

---

## 3. The CSS Box Model

Every HTML element is represented as a rectangular box.

The box model consists of four parts:

1. **Content:** The actual text, image, or other content.
2. **Padding:** Space between the content and the border.
3. **Border:** The edge surrounding the element.
4. **Margin:** Space outside the border.

Example:

```css
.card {
  width: 300px;
  padding: 20px;
  border: 2px solid green;
  margin: 16px;
}
```

### box-sizing

By default, CSS uses `content-box`. This means padding and borders are added to the declared width and height.

A common reset is:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

With `border-box`, the declared width and height include the content, padding, and border.

This makes element sizing more predictable.

---

## 4. Inheritance

Some CSS properties are inherited from parent elements by their children.

Common inherited properties include:

- `color`
- `font-family`
- `font-size`
- `line-height`
- `text-align`

Properties that generally do not inherit include:

- `margin`
- `padding`
- `border`
- `background-color`
- `width`

Example:

```css
body {
  color: #25352d;
  font-family: Arial, sans-serif;
}
```

Text inside the body will generally inherit these values unless another rule overrides them.

### Inheritance vs. Specificity

These concepts are related but serve different purposes:

- **Inheritance** passes certain CSS values from parent elements to children.
- **Specificity** determines which competing CSS declaration takes priority.

---

## 5. Flexbox

Flexbox is a one-dimensional CSS layout system. It arranges elements along a single main axis.

It is useful for:

- Navigation bars
- Headers
- Sidebars
- Aligning buttons
- Arranging elements in rows or columns

### Creating a Flex Container

```css
.container {
  display: flex;
}
```

This creates a flex container. Its direct children become flex items.

### Main Flexbox Properties

| Property          | Purpose                                |
| ----------------- | -------------------------------------- |
| `display: flex`   | Creates a flex container               |
| `flex-direction`  | Controls row or column direction       |
| `justify-content` | Aligns items along the main axis       |
| `align-items`     | Aligns items along the cross axis      |
| `gap`             | Controls spacing between items         |
| `flex-wrap`       | Allows items to wrap onto another line |

Example:

```css
.navigation {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}
```

### Main Axis and Cross Axis

With the default `flex-direction: row`:

- Main axis: horizontal
- Cross axis: vertical
- `justify-content`: controls horizontal distribution.
- `align-items`: controls vertical alignment.

With `flex-direction: column`, these axes switch.

**Important:** Flexbox only directly affects the children of its container. Nested flex containers can independently control their own children.

---

## 6. CSS Grid

CSS Grid is a two-dimensional layout system.

Unlike Flexbox, which primarily handles one direction at a time, Grid controls rows and columns simultaneously.

It is useful for:

- Card collections
- Image galleries
- Dashboard layouts
- Complex page layouts

### Creating a Grid

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
```

This creates two equal-width columns.

### The fr Unit

`fr` represents a fraction of the available space.

For example:

```css
grid-template-columns: 1fr 2fr 1fr;
```

The available space is divided into four equal fractions:

- First column: 25%
- Second column: 50%
- Third column: 25%

This calculation assumes the available space has already accounted for the gaps.

### Responsive Grids

A useful pattern is:

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
}
```

This allows the browser to fit as many columns as possible while maintaining a minimum width of 250px.

- `auto-fit` allows available columns to expand.
- `minmax()` defines minimum and maximum track sizes.
- `1fr` distributes the remaining available space.

### auto-fit vs. auto-fill

- `auto-fit` collapses unused tracks so occupied columns can expand.
- `auto-fill` preserves empty tracks.

---

## 7. Responsive Design and Media Queries

Responsive design allows a website to adapt to different screen sizes and devices.

A common approach is **mobile-first development**.

This means writing the initial styles for smaller screens and adding layout changes for larger screens.

### Media Queries

```css
/* Base styles for smaller screens */
.navigation {
  display: flex;
  flex-direction: column;
}

/* Larger screens */
@media (min-width: 768px) {
  .navigation {
    flex-direction: row;
  }
}
```

### min-width vs. max-width

- `min-width: 768px` applies when the viewport is at least 768px wide.
- `max-width: 768px` applies when the viewport is no wider than 768px.

Breakpoints should be chosen based on when the content or layout needs to change, rather than relying exclusively on specific device sizes.

---

## 8. CSS Positioning

The `position` property controls how elements are positioned within a document.

| Position   | Behavior                                                                            |
| ---------- | ----------------------------------------------------------------------------------- |
| `static`   | Default positioning                                                                 |
| `relative` | Remains in normal flow and can establish a containing block                         |
| `absolute` | Removed from normal flow and positioned relative to the nearest positioned ancestor |
| `fixed`    | Positioned relative to the viewport                                                 |
| `sticky`   | Behaves normally until a scrolling threshold is reached                             |

### Relative and Absolute Positioning

A common use case is placing a badge over an image.

```css
.photo-card {
  position: relative;
}

.date-badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
```

The parent establishes the positioning context for the badge.

If no suitable positioned ancestor exists, an absolutely positioned element uses the initial containing block.

### Fixed vs. Sticky

- `fixed` elements remain attached to the viewport and are removed from normal document flow.
- `sticky` elements retain their space in normal flow and stick when they reach a specified scrolling threshold.

### z-index

`z-index` controls the stacking order of positioned elements and other elements within the relevant stacking context.

It is useful for overlays, badges, dropdowns, and menus.

---

## 9. Typography, Colors, and Spacing

Good visual design depends on consistency.

CSS custom properties allow developers to define reusable values.

### CSS Variables

```css
:root {
  --color-primary: #243b32;
  --color-background: #f5f5f0;

  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;

  --font-size-base: 16px;
  --font-size-lg: 20px;
}
```

Use variables with `var()`:

```css
.card {
  padding: var(--spacing-3);
  background-color: var(--color-background);
}
```

Variables defined in `:root` are available throughout the document unless overridden.

### Typography Properties

| Property         | Purpose                                 |
| ---------------- | --------------------------------------- |
| `font-family`    | Defines the typeface                    |
| `font-size`      | Controls text size                      |
| `font-weight`    | Controls text thickness                 |
| `line-height`    | Controls vertical spacing between lines |
| `letter-spacing` | Controls spacing between characters     |

Example:

```css
body {
  font-family: Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
}

h1 {
  font-size: 36px;
  font-weight: 700;
  line-height: 1.2;
}
```

Headings should establish a clear visual hierarchy, but their HTML levels must still reflect the document structure.

---

## 10. Pseudo-classes, Hover, and Transitions

Pseudo-classes describe a particular state of an element.

Common examples:

| Pseudo-class     | Purpose                                                     |
| ---------------- | ----------------------------------------------------------- |
| `:hover`         | Pointer is over an element                                  |
| `:focus`         | Element has keyboard or programmatic focus                  |
| `:focus-visible` | Browser determines a visible focus indicator is appropriate |
| `:active`        | Element is being activated                                  |

### Transitions

Transitions animate changes between CSS property values.

```css
.nav-link {
  color: var(--color-primary);
  transition: color 200ms ease;
}

.nav-link:hover {
  color: var(--color-secondary);
}
```

This creates a smooth color change.

Another example:

```css
.card {
  transition:
    transform 200ms ease,
    box-shadow 200ms ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgb(0 0 0 / 10%);
}
```

Transitions should be subtle and purposeful.

---

## 11. Accessibility in CSS

Accessibility should be considered throughout development, not added as an afterthought.

### Keyboard Focus

People who cannot or prefer not to use a mouse may navigate websites using a keyboard.

A visible focus indicator helps them understand which element is currently selected.

```css
:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 3px;
}
```

Do not remove focus indicators unless an equally effective replacement is provided.

### Color Contrast

Text needs sufficient contrast against its background.

WCAG AA contrast guidelines:

| Content                                     | Minimum Contrast |
| ------------------------------------------- | ---------------: |
| Normal-sized text                           |            4.5:1 |
| Large text                                  |              3:1 |
| Important interface components and graphics |              3:1 |

Large text means at least 24px regular or approximately 18.7px bold.

Do not communicate information through color alone.

For example, an error should not be represented only by a red border. Include explanatory text or another meaningful indicator.

### Reduced Motion

Some people experience dizziness, nausea, or discomfort from animations and movement.

Operating systems allow users to request reduced motion. CSS can detect this preference through the `prefers-reduced-motion` media query.

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

This is a useful global fallback. Individual components may need additional overrides for transforms or more complex animations.

The goal is to reduce unnecessary motion without removing useful information or functionality.

### Responsive Images

Images should adapt to their containers.

```css
img {
  display: block;
  max-width: 100%;
  height: auto;
}
```

This helps prevent images from overflowing on smaller screens.

---

## 12. CSS Architecture and Organization

As a website grows, keeping all CSS in one file can become difficult to maintain.

Separating global styles from component-specific styles makes applications easier to organize.

### Global CSS

Global styles affect the application as a whole.

Examples:

- CSS resets
- Default typography
- Page backgrounds
- Shared design tokens
- General accessibility defaults

### CSS Modules

CSS Modules scope class names locally to a component.

Example structure:

```text
components/
└── layout/
    ├── AppLayout.tsx
    └── AppLayout.module.css
```

Import the module:

```tsx
import styles from './AppLayout.module.css';

export function AppLayout() {
  return (
    <div className={styles.appShell}>
      <aside className={styles.sidebar}>...</aside>
    </div>
  );
}
```

The CSS file:

```css
.appShell {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  background-color: var(--color-primary);
}
```

CSS Modules automatically generate locally scoped class names, reducing accidental conflicts between components.

### Choosing Where Styles Belong

| Style                     | Appropriate Location     |
| ------------------------- | ------------------------ |
| Global font family        | `global.css`             |
| Shared colors and spacing | `tokens.css`             |
| Application-wide reset    | `global.css`             |
| Sidebar appearance        | `AppLayout.module.css`   |
| Card appearance           | `Card.module.css`        |
| Gallery-specific layout   | Gallery component module |

A useful principle:

**Shared design decisions, locally scoped implementation.**

---

# Further Reading

These resources provide additional explanations, examples, and documentation.

### CSS Fundamentals

- [MDN — CSS First Steps](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics)
- [MDN — CSS Selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors)
- [MDN — The Box Model](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model)

### Layout and Responsive Design

- [MDN — CSS Layout](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout)
- [MDN — Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout)
- [MDN — CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
- [MDN — Media Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries)

### Styling and Architecture

- [MDN — CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Vite — CSS Modules](https://vite.dev/guide/features.html#css-modules)

### Accessibility

- [W3C WAI — Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/)
- [WebAIM — Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

---

# Practical Exercise

Build a responsive collection of cards using CSS Grid.

Each card should contain:

- An image
- A heading
- A short description
- A link to view more information

### Requirements

1. Use semantic HTML.
2. Use CSS Grid for the card collection.
3. Make the layout responsive.
4. Use CSS variables for colors and spacing.
5. Use a CSS Module for component styling.
6. Include visible keyboard focus indicators.
7. Ensure text has sufficient color contrast.
8. Respect reduced-motion preferences.
9. Ensure images resize without overflowing.
10. Use meaningful alternative text for informative images and empty alt text for decorative images.

Try implementing the exercise independently before referring to previous examples.

---

# Knowledge Check

Try answering these questions without looking at the lesson notes.

1. What are the four parts of the CSS box model?
2. What is the difference between padding and margin?
3. What is CSS specificity, and which has higher specificity: an ID or a class?
4. What is the difference between inheritance and specificity?
5. What is the difference between Flexbox and Grid?
6. What is the difference between `justify-content` and `align-items`?
7. What does `1fr` represent in CSS Grid?
8. What is the difference between `min-width` and `max-width`?
9. What is the difference between `relative` and `absolute` positioning?
10. What is the purpose of `z-index`?
11. What is the difference between `font-family` and `font-weight`?
12. What does `:hover` do?
13. Why should keyboard focus indicators remain visible?
14. What does `prefers-reduced-motion` detect?
15. What is the difference between global CSS and CSS Modules?
16. Why are CSS variables useful?
17. Why shouldn't color be the only way to communicate an error?
18. What contrast ratio does WCAG AA require for normal-sized text?

---

# Completion Checklist

- [ ] Understand CSS selectors and syntax.
- [ ] Understand the cascade and specificity.
- [ ] Understand the box model.
- [ ] Understand inheritance.
- [ ] Understand Flexbox layouts.
- [ ] Understand CSS Grid layouts.
- [ ] Understand responsive design.
- [ ] Understand CSS positioning.
- [ ] Understand typography and design tokens.
- [ ] Understand hover states and transitions.
- [ ] Understand keyboard focus and color contrast.
- [ ] Understand reduced-motion preferences.
- [ ] Understand global CSS and CSS Modules.
- [ ] Complete the responsive card exercise.

---

**Next Learning Section: JavaScript Fundamentals**

JavaScript introduces programming logic and interactivity, allowing webpages to respond to user actions, manipulate data, and create dynamic experiences.
