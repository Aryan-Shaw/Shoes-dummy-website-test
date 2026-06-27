# Animated Features Showcase Landing Page

## Problem Statement

You need to build an interactive landing page that showcases product features with smooth scroll-triggered animations. The page must demonstrate your understanding of GSAP fundamentals: `.to()` animations, ScrollTrigger plugin registration, scroll timing controls (`start`, `end`), class toggling, and scroll-linked animations (`scrub`).

---

## Requirements

### Page Structure

Your webpage must contain:

1. **Header Section** — A simple title and subtitle (non-animated)
2. **Hero Section** — Large text that fades out and moves up as user scrolls
3. **Feature Cards Grid** — 4 cards displaying different features
4. **Parallax Section** — A section with text that moves slower than scroll speed
5. **Stats Section** — 3 stat boxes with numbers
6. **Footer** — Basic footer text

---

### Animation Specifications

#### Animation 1: Feature Card Entrance (Use `.to()` + `start` + `end`)

- **Trigger:** Each `.feature-card` element
- **Initial State:** Cards start with `opacity: 0` and offset `y: 50px` (below their final position)
- **Animation:** When the top of each card reaches 80% down the viewport, animate it to `opacity: 1` and `y: 0`
- **Duration:** 1 second
- **Scroll Behavior:** Animation should be tied smoothly to scroll position (`scrub: 1`)
- **Direction:** Cards animate from bottom-to-top as you scroll

#### Animation 2: Feature Card Class Toggle (Use `toggleClass`)

- **Trigger:** Each `.feature-card` element
- **Active Class:** `.active` (should change card background to gradient, text to white, and slightly scale up)
- **Behavior:** The `.active` class should be applied when the card is in view and removed when it leaves view
- **Toggle Actions:** `play reverse play reverse` (play on enter, reverse on leave, repeat)

#### Animation 3: Hero Text Parallax (Use `scrub`)

- **Trigger:** The `.hero-content` (`h2` and `p` tags)
- **Animation Type:** As user scrolls through the hero section:
  - The `<h2>` moves up 100px and fades to `opacity: 0`
  - The `<p>` moves up 50px and fades to `opacity: 0`
- **Scroll Binding:** Use `scrub: 1` so animation moves exactly as user scrolls
- **Effect:** Hero text should completely disappear by the time user scrolls to the features section

#### Animation 4: Parallax Text Effect (Use `scrub` with different speed)

- **Trigger:** `.parallax-text` in the parallax section
- **Animation:** Text moves down (`y: 100`) and fades (`opacity: 0.5`)
- **Scrub Value:** Use `scrub: 2` (slower parallax, more pronounced effect)
- **Timing:** Animate from when parallax section enters viewport to when it exits

#### Animation 5: Stat Counter (Use `.to()` with `textContent`)

- **Trigger:** `.stat-number` elements (`50K+`, `99.9%`, `24/7`)
- **Animation:** Counter should animate from `0` to final value when stats section comes into view
- **Duration:** 2 seconds
- **Behavior:** Only plays once (`toggleActions: 'play none none none'`)
- **Note:** You may need to handle the "K", "+", "%", "/7" manually or use text replacement

---

## Technical Constraints

1. **Must use `gsap.registerPlugin(ScrollTrigger)`** at the start of your JavaScript
2. **All scroll-triggered animations must use ScrollTrigger** (not simple event listeners)
3. **Must use `scrub` for at least 3 animations** to show understanding of scroll-linked timing
4. **Must use `toggleClass` for feature cards** to demonstrate class toggling
5. **Must use `toggleActions` property** to control animation direction based on scroll direction
6. **Animations must be smooth and not janky** — proper scrub values required

---

## Expected Behavior

| Action | Expected Result |
|--------|-----------------|
| User opens page | Hero text visible, feature cards invisible below |
| User scrolls down slowly | Hero text fades and moves up in sync with scroll |
| User scrolls to feature cards | Cards slide up and fade in one by one as they enter viewport |
| User scrolls through a feature card | `.active` class is applied (style changes), removed when card leaves |
| User scrolls to parallax section | Text moves slower than scroll speed (creates depth effect) |
| User scrolls to stats section | Numbers animate from 0 to final values (counter effect) |
| User scrolls back up | Animations reverse (cards fade out, hero text reappears) |

---

## Deliverables

You must create **3 files**:

1. **`index.html`** — Page structure with semantic HTML
2. **`style.css`** — Styling (including `.active` class styling)
3. **`script.js`** — All GSAP animations using concepts learned

---

## Debugging Tips

- Set `markers: true` in any `scrollTrigger` object to visualize `start` and `end` positions
- Open browser DevTools console to verify GSAP is loaded
- Test on different scroll speeds to ensure `scrub` values feel right
- Use `console.log()` to verify animations are triggering at correct times

---

## Download Files

I've created the markdown file above in the proper format. You can now:

1. **Copy this entire markdown** and save it as `PROBLEM_STATEMENT.md` in your project folder
2. **Reference it while coding** to keep track of all requirements
3. **Use it as a checklist** — mark off each animation as you complete it

This format makes it easy to track what you've built and what's left to do. Good luck! 🚀