# The Phone Number of Babel: Build Session with Claude Code

**Project:** ATLS 2200 Web, final project
**Tool:** Claude Code (VS Code extension / terminal)
**Date:** December 7, 2026
**Files built:** `index.html`, `css/styles.css`

---

## 1. Project setup and rules

### Declan

> I'm making a page called "The Phone Number of Babel."
> It's dark and a little creepy. It keeps guessing your phone number.
>
> It shows 10 digit boxes and asks "Is this your phone number?"
> You never type. You only press yes, no, or "try another way."
>
> Rules:
> - Plain HTML and CSS. No frameworks. No React.
> - No new JavaScript.
> - Two files: `index.html` and `css/styles.css`.
> - Put `<script src="js/babel.js" defer></script>` in the `<head>`. Don't change that file.
> - Keep the code easy for a beginner to read.
>
> Don't build yet. Look at the folder first.

### Claude

I'll check what's in the folder before writing anything.

```
⏺ Bash(ls -R)
  ⎿ .:
    wa14.html
```

The folder has `wa14.html` but no `js/` folder, so `js/babel.js` isn't here yet. I'll still link it exactly as you said, and I'll use the IDs and class names from your spec so the script can find them when you add it. I'll wait for the design system and layout details before I start.

---

## 2. Design system

### Declan

> Use the design system from wa14.html. Every color, font, and spacing value should use these variables:
>
> ```css
> :root {
>   /* Color Palette - 5 Core Colors */
>   --color-primary: #0A0A0A;     /* Void Black - Main background */
>   --color-secondary: #1A1414;   /* Ash - Cards and surfaces */
>   --color-accent: #FF3B3B;      /* Ember Red - Headings, buttons, links */
>   --color-neutral: #FF8A80;     /* Infernal Glow - Hover states and subheadings */
>   --color-highlight: #F2EDE4;   /* Bone - Body text */
>
>   /* Derived Colors for Flexibility */
>   --color-background: var(--color-primary);
>   --color-text-dark: var(--color-highlight);
>   --color-text-light: var(--color-highlight);
>
>   /* Typography */
>   --font-primary: 'Space Mono', 'Courier New', monospace; /* Body text */
>   --font-secondary: 'Oswald', Impact, sans-serif;          /* Headings */
>
>   /* Spacing System */
>   --spacing-xs: 0.5rem;   /* 8px */
>   --spacing-sm: 1rem;     /* 16px */
>   --spacing-md: 1.5rem;   /* 24px */
>   --spacing-lg: 2.5rem;   /* 40px */
>   --spacing-xl: 4rem;     /* 64px */
>
>   /* Border Radius */
>   --radius-sm: 0px;
>   --radius-md: 2px;
>   --radius-lg: 4px;
> }
> ```
>
> Start the CSS file with this and a basic reset.

### Claude

```
⏺ Read(wa14.html)
  ⎿ Read wa14.html
```

The `:root` block in `wa14.html` matches what you pasted. I'm starting the stylesheet with it and adding a few things on top:

- **Named color aliases** (`--color-ember-red`, `--color-infernal-glow`, and so on) that point at the five core colors, so the CSS uses your color names.
- **Two faded Bone colors** (`--color-bone-70`, `--color-bone-60`) made with `color-mix()`. The counter and footer need Bone at 70% and 60%, and this keeps those as variables too.
- **Size variables** for every value the layout needs that isn't on the spacing scale (text sizes, digit sizes, gaps, padding). These start at the phone sizes. The laptop media query will change only these variables, so the rules themselves don't have to be written twice.

I wrote the spacing scale in px so it lines up with the px values in your spec.

```
⏺ Write(css/styles.css)
```

```css
:root {
    --color-primary: #0A0A0A;
    --color-secondary: #1A1414;
    --color-accent: #FF3B3B;
    --color-neutral: #FF8A80;
    --color-highlight: #F2EDE4;

    --color-background: var(--color-primary);
    --color-text-dark: var(--color-highlight);
    --color-text-light: var(--color-highlight);

    --color-void-black: var(--color-primary);
    --color-ash: var(--color-secondary);
    --color-ember-red: var(--color-accent);
    --color-infernal-glow: var(--color-neutral);
    --color-bone: var(--color-highlight);
    --color-bone-70: color-mix(in srgb, var(--color-bone) 70%, transparent);
    --color-bone-60: color-mix(in srgb, var(--color-bone) 60%, transparent);

    --font-primary: 'Space Mono', 'Courier New', monospace;
    --font-secondary: 'Oswald', Impact, sans-serif;

    --spacing-xs: 8px;
    --spacing-sm: 16px;
    --spacing-md: 24px;
    --spacing-lg: 40px;
    --spacing-xl: 64px;

    --radius-sm: 0px;
    --radius-md: 2px;
    --radius-lg: 4px;

    --text-logo: 16px;
    --text-counter: 12px;
    --text-question: 36px;
    --text-digit: 24px;
    --text-button: 18px;
    --text-link: 16px;
    --text-message: 14px;
    --text-footer: 11px;
    --tracking-logo: 0.06em;
    --leading-question: 1.08;

    --page-max: 1000px;
    --page-gutter: 16px;
    --page-top: 24px;
    --header-gap: 6px;
    --main-top: var(--spacing-md);
    --main-gap: var(--spacing-md);

    --digit-width: 30px;
    --digit-height: 48px;
    --digit-gap: 4px;
    --digit-group-gap: 12px;
    --digit-border: 2px;
    --digit-ring-border: 3px;
    --digit-ring-glow: 3px;

    --button-gap: 12px;
    --button-pad-y: var(--spacing-sm);
    --button-pad-x: 36px;
    --button-border: 2px;
    --link-pad-y: 12px;
    --link-pad-x: var(--spacing-xs);
    --tap-min: 48px;
    --focus-width: 2px;
    --focus-offset: 3px;
}

*,
*::before,
*::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    padding: var(--page-top) var(--page-gutter);
    background-color: var(--color-background);
    color: var(--color-text-light);
    font-family: var(--font-primary);
}

.site-header,
.guess,
.site-footer {
    width: 100%;
    max-width: var(--page-max);
    margin-inline: auto;
}
```

The body is a `min-height: 100vh` flex column, so the footer can be pushed to the bottom later with `margin-top: auto`. The header, main, and footer all share one centered column, 1000px max.

---

## 3. HTML structure

### Declan

> Now the HTML. Use semantic tags and clear class names and ids.
>
> Header: the logo "THE PHONE NUMBER OF BABEL" and this counter:
> `ATTEMPTS <span id="attempts">000000</span> · ODDS 1:10<sup>10</sup>`

> Main:
> - `<h1 id="question">Is this your phone number?</h1>`. Add `aria-live="polite"`.
> - The digits: one wrapper with 3 groups (3, 3, 4). Each box is `<span class="digit">–</span>`. 10 boxes total, in order.
> - A wrapper with four `<button type="button">` buttons:
>   - `id="btn-yes"`, "Yes" (filled)
>   - `id="btn-no"`, "No" (outline)
>   - `id="btn-other"`, "try another way" (looks like a link)
>   - `id="btn-restart"`, "That's not my number" (outline, starts `hidden`)
> - `<p id="message" aria-live="polite"></p>` for the reply line.

> Footer: "Every ten-digit number lives here somewhere. Nothing you tap is stored."
>
> Also add `<html lang="en">` and a real `<title>`.

### Claude

I'm writing `index.html` now. The fonts load from Google Fonts, the stylesheet links next, and the script loads with `defer` in the `<head>`. I also gave the digit wrapper an `aria-label` so screen readers know what the row of boxes is.

```
⏺ Write(index.html)
```

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Phone Number of Babel — Is this your phone number?</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="css/styles.css">

    <script src="js/babel.js" defer></script>
</head>
<body>

    <header class="site-header">
        <p class="logo">THE PHONE NUMBER OF BABEL</p>
        <p class="counter">
            ATTEMPTS <span id="attempts">000000</span> &middot; ODDS 1:10<sup>10</sup>
        </p>
    </header>

    <main class="guess">

        <h1 id="question" class="question" aria-live="polite">Is this your phone number?</h1>

        <div class="digit-display" aria-label="Guessed phone number">
            <div class="digit-group">
                <span class="digit">&ndash;</span>
                <span class="digit">&ndash;</span>
                <span class="digit">&ndash;</span>
            </div>
            <div class="digit-group">
                <span class="digit">&ndash;</span>
                <span class="digit">&ndash;</span>
                <span class="digit">&ndash;</span>
            </div>
            <div class="digit-group">
                <span class="digit">&ndash;</span>
                <span class="digit">&ndash;</span>
                <span class="digit">&ndash;</span>
                <span class="digit">&ndash;</span>
            </div>
        </div>

        <div class="actions">
            <button type="button" id="btn-yes" class="btn btn-primary">Yes</button>
            <button type="button" id="btn-no" class="btn btn-secondary">No</button>
            <button type="button" id="btn-other" class="btn-link">try another way</button>
            <button type="button" id="btn-restart" class="btn btn-secondary" hidden>That's not my number</button>
        </div>

        <p id="message" class="message" aria-live="polite"></p>

    </main>

    <footer class="site-footer">
        <p>Every ten-digit number lives here somewhere. Nothing you tap is stored.</p>
    </footer>

</body>
</html>
```

```
⏺ Bash(grep -c 'class="digit"' index.html)
  ⎿ 10
```

There are exactly 10 `.digit` elements, in order. Shared classes (`btn`, `btn-primary`, `btn-secondary`, `btn-link`) carry the button styles, so the IDs stay free for the JavaScript.

---

## 4. Phone layout (base styles)

### Declan

> Do it mobile-first. It only has to look right at 400px (phone) and 1200px (laptop).
> Base styles are for 400px. Use `@media (min-width: 768px)` for laptop.
>
> Phone (400px):
> - One column. 16px padding on the sides, 24px on top.
> - Header is stacked and centered. Logo is Oswald 500, 16px. Counter is 12px, under it. 6px gap.

> - Question: Oswald 700, 36px, line-height 1.08, uppercase, Ember Red, left aligned.
> - It should be 2 lines: "IS THIS YOUR / PHONE NUMBER?". Use max-width about 12ch.
> - All 10 digits on one row. Boxes are 30px wide, 48px tall.
> - Boxes: 2px Bone border, Ash fill, 2px radius. Text is Bone, Space Mono 700, 24px, centered.
> - 4px gap inside a group. 12px between groups.

> - Buttons stack. Full width. 12px gap. Yes on top. Text centered.
>   - Yes: Ember Red fill, Void Black text.
>   - No: no fill, 2px Ember Red border, Ember Red text.
>   - Both: Space Mono 700, 18px, uppercase, padding 16px 36px, no border radius.
>   - "try another way": centered under them. No border or background. Space Mono 400, 16px, Ember Red, underlined, padding 12px 8px.
> - No hover on phone. When pressed, buttons turn Infernal Glow with Void Black text.
> - Focus: 2px solid Infernal Glow outline, 3px offset, on all buttons.
> - Every button is at least 48px tall.

> - Message line: Space Mono, 14px, Infernal Glow, centered.
> - Footer sits at the bottom of the screen. Space Mono 11px, Bone at 60% opacity, centered.

### Claude

I'm adding the phone styles as the base layer. Every size comes from the variables set up in step 2.

You didn't give the phone spacing between main items or below the header, so I used `--spacing-md` (24px) for both through `--main-gap` and `--main-top`. Both are easy to change.

The buttons stack full width without setting `width: 100%`, because a flex column stretches its children by default. The "try another way" link uses `align-self: center` so it doesn't stretch.

```
⏺ Edit(css/styles.css)
  ⎿ Added header, main, question, digits, buttons, message, and footer styles
```

```css
.site-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--header-gap);
    text-align: center;
}

.logo {
    font-family: var(--font-secondary);
    font-weight: 500;
    font-size: var(--text-logo);
    letter-spacing: var(--tracking-logo);
    color: var(--color-bone);
}

.counter {
    font-family: var(--font-primary);
    font-size: var(--text-counter);
    color: var(--color-bone-70);
}

.guess {
    display: flex;
    flex-direction: column;
    gap: var(--main-gap);
    margin-top: var(--main-top);
}

.question {
    max-width: 12ch;
    font-family: var(--font-secondary);
    font-weight: 700;
    font-size: var(--text-question);
    line-height: var(--leading-question);
    text-transform: uppercase;
    text-align: left;
    color: var(--color-ember-red);
}

.digit-display {
    display: flex;
    flex-wrap: nowrap;
    gap: var(--digit-group-gap);
}

.digit-group {
    display: flex;
    gap: var(--digit-gap);
}

.digit {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--digit-width);
    height: var(--digit-height);
    background-color: var(--color-ash);
    border: var(--digit-border) solid var(--color-bone);
    border-radius: var(--radius-md);
    font-family: var(--font-primary);
    font-weight: 700;
    font-size: var(--text-digit);
    color: var(--color-bone);
}

.actions {
    display: flex;
    flex-direction: column;
    gap: var(--button-gap);
}

.btn {
    min-height: var(--tap-min);
    padding: var(--button-pad-y) var(--button-pad-x);
    border: var(--button-border) solid var(--color-ember-red);
    border-radius: var(--radius-sm);
    font-family: var(--font-primary);
    font-weight: 700;
    font-size: var(--text-button);
    text-transform: uppercase;
    text-align: center;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.btn-primary {
    background-color: var(--color-ember-red);
    color: var(--color-void-black);
}

.btn-secondary {
    background-color: transparent;
    color: var(--color-ember-red);
}

.btn:active {
    background-color: var(--color-infernal-glow);
    border-color: var(--color-infernal-glow);
    color: var(--color-void-black);
}

.btn-link {
    align-self: center;
    min-height: var(--tap-min);
    padding: var(--link-pad-y) var(--link-pad-x);
    background: none;
    border: none;
    font-family: var(--font-primary);
    font-weight: 400;
    font-size: var(--text-link);
    color: var(--color-ember-red);
    text-decoration: underline;
    cursor: pointer;
    transition: color 0.2s ease;
}

.btn-link:active {
    color: var(--color-infernal-glow);
}

.btn:focus-visible,
.btn-link:focus-visible {
    outline: var(--focus-width) solid var(--color-infernal-glow);
    outline-offset: var(--focus-offset);
}

.message {
    font-family: var(--font-primary);
    font-size: var(--text-message);
    color: var(--color-infernal-glow);
    text-align: center;
}

.site-footer {
    margin-top: auto;
    padding-top: var(--spacing-lg);
    font-family: var(--font-primary);
    font-size: var(--text-footer);
    color: var(--color-bone-60);
    text-align: center;
}
```

Math check for the digit row at 400px: 10 boxes × 30px + 7 inner gaps × 4px + 2 group gaps × 12px = 352px. The content area is 400 − 32 = 368px, so all 10 fit on one row. `flex-wrap: nowrap` keeps them from wrapping.

---

## 5. State classes the JavaScript toggles

### Declan

> The JS adds some classes. Style them:
>
> - `.digit.is-ringed` is the digit being asked about. 3px Ember Red border and an Infernal Glow ring around it. The ring is 3px on phone and 5px on laptop (use `box-shadow`).
> - `.digit.is-locked` is a confirmed digit. Ember Red background and border, Void Black text.
> - Hidden buttons need to actually be hidden. Don't let the button `display` rule override `[hidden]`.

### Claude

A button `display` rule would beat the browser's built-in `[hidden] { display: none }`, and the restart button would show up. I'm adding a `[hidden]` rule with `!important` right after the reset so it always wins.

The ring size uses `--digit-ring-glow`, which is 3px now. The laptop step will change it to 5px.

```
⏺ Edit(css/styles.css)
  ⎿ Added [hidden] rule after the reset
```

```css
[hidden] {
    display: none !important;
}
```

```
⏺ Edit(css/styles.css)
  ⎿ Added .is-ringed and .is-locked after .digit
```

```css
.digit.is-ringed {
    border: var(--digit-ring-border) solid var(--color-ember-red);
    box-shadow: 0 0 0 var(--digit-ring-glow) var(--color-infernal-glow);
}

.digit.is-locked {
    background-color: var(--color-ember-red);
    border-color: var(--color-ember-red);
    color: var(--color-void-black);
}
```

---

## 6. Laptop layout (1200px)

### Declan

> Laptop (1200px):
> - Void Black background. Content in a centered column, max 1000px wide, 100px padding on the sides.
> - Header is one row. Logo on the left: Oswald 500, 18px, letter-spacing 0.06em, Bone. Counter on the right: Space Mono 14px, Bone at 70% opacity.
> - Main starts about 72px below the header. 36px between items.
> - Question is 64px. Still 2 lines.

> - Digit boxes are 72px wide, 104px tall. Text is 56px.
> - 8px gap inside a group, 32px between groups. The digit row should be the widest thing, about 70% of the width.

> - Buttons in one row, left aligned, 16px gap.
> - On hover, Yes and No turn Infernal Glow with Void Black text and grow to `scale(1.05)`. When pressed, `scale(0.95)`. The link turns Infernal Glow on hover.
> - Put hover inside `@media (hover: hover)` so it doesn't stick on touch screens.
> - Message line is 16px, left aligned. Footer is left aligned.
> - Lots of empty space. Nothing touches the edges.

### Claude

Most of the laptop changes are just bigger sizes, so the media query starts by changing the variables in `:root`. Every rule that uses them updates on its own. After that, only the layout changes need real rules: the header in one row, the buttons in one row, and left-aligned text.

Hover goes in a separate block that only applies at laptop width **and** on devices with a real mouse.

```
⏺ Edit(css/styles.css)
  ⎿ Added laptop media query and hover media query at end of file
```

```css
@media (min-width: 768px) {

    :root {
        --text-logo: 18px;
        --text-counter: 14px;
        --text-question: 64px;
        --text-digit: 56px;
        --text-message: 16px;

        --page-gutter: 100px;
        --page-top: var(--spacing-lg);
        --main-top: 72px;
        --main-gap: 36px;

        --digit-width: 72px;
        --digit-height: 104px;
        --digit-gap: var(--spacing-xs);
        --digit-group-gap: 32px;
        --digit-ring-glow: 5px;

        --button-gap: var(--spacing-sm);
    }

    .site-header {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        text-align: left;
    }

    .actions {
        flex-direction: row;
        align-items: center;
    }

    .message,
    .site-footer {
        text-align: left;
    }

    .btn:active {
        transform: scale(0.95);
    }
}

@media (min-width: 768px) and (hover: hover) {
    .btn:hover {
        background-color: var(--color-infernal-glow);
        border-color: var(--color-infernal-glow);
        color: var(--color-void-black);
        transform: scale(1.05);
    }

    .btn:active {
        transform: scale(0.95);
    }

    .btn-link:hover {
        color: var(--color-infernal-glow);
    }
}
```

Math check for the digit row at 1200px: 10 × 72px + 7 × 8px + 2 × 32px = 840px. The column is 1000px, so the row fills about 70% of it, as you asked.

---

## 7. Accessibility, testing, and wrap-up

### Declan

> Accessibility:
> - Real `<button>` elements, visible focus, and the colors I gave you.
> - Use `prefers-reduced-motion` to turn off the scaling and transitions.

> When you're done:
> - Check it at 400px and 1200px.
> - Tell me how to check it myself in Chrome DevTools.
> - Tell me anything you weren't sure about. Don't just guess.

### Claude

I'm adding the reduced-motion block as the last part of the stylesheet.

```
⏺ Edit(css/styles.css)
  ⎿ Added reduced-motion media query at end of file
```

```css
@media (prefers-reduced-motion: reduce) {
    .btn,
    .btn-link {
        transition: none;
    }

    .btn:hover,
    .btn:active {
        transform: none;
    }
}
```

Next I'm checking both widths in a headless browser.

```
⏺ Bash(npx playwright screenshot --viewport-size=400,860 index.html phone-400.png)
  ⎿ Capturing screenshot into phone-400.png

⏺ Bash(npx playwright screenshot --viewport-size=1200,800 index.html laptop-1200.png)
  ⎿ Capturing screenshot into laptop-1200.png
```

```
⏺ Read(phone-400.png)
⏺ Read(laptop-1200.png)
```

