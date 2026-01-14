# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Commands

### Development
```bash
npm run dev
```
Starts the Vite development server on `http://localhost:5173` with hot module replacement.

### Build
```bash
npm run build
```
Creates an optimized production build in the `dist/` directory.

### Preview
```bash
npm run preview
```
Locally preview the production build after running `npm run build`.

## Architecture

### File Structure
Vanilla HTML/CSS/JavaScript single-page portfolio:

- **index.html**: Complete HTML structure with all sections
- **styles.css**: All styles including animations and responsive design
- **main.js**: Vanilla JavaScript for interactions and scroll animations
- **vite.config.js**: Minimal Vite configuration (no framework plugins)

### Page Structure
Single-page portfolio with four main sections:

- **Navigation**: Fixed header with smooth scroll links to sections
- **Hero Section**: Main landing with animated text, CTA button, and floating background shapes
- **Projects Section**: Grid of project cards with hover effects and dynamic color transitions
- **Contact Section**: Call-to-action area
- **Footer**: Copyright and attribution

### Styling Approach
- All styles consolidated in `styles.css`
- Purple-blue gradient color palette: `#667eea`, `#764ba2`, `#f093fb`, `#4facfe`
- Dark theme base colors: `#0f0f1e`, `#1a1a2e`, `#0a0a15`
- CSS Grid for responsive project layout
- CSS custom properties (`--card-color`) for dynamic hover effects

### Animation System
Pure CSS animations with JavaScript-triggered scroll animations:

1. **Page load animations**: CSS `@keyframes` with animation delays
   - `slideDown`: Navigation entry
   - `fadeInUp`: Hero content and sections
   - `fadeInLeft`: Hero title and subtitle
   - `float1-5`: Background shapes with infinite loops

2. **Scroll-triggered animations**: Intersection Observer adds `.visible` class to trigger animations
   - Section titles fade in on scroll
   - Project cards stagger in with delays
   - Tech tags scale in after card appears

3. **Interactive hover animations**: CSS transitions and JavaScript for dynamic colors
   - Nav links scale on hover
   - Buttons scale with shadow effects
   - Project cards lift up and change gradient background (via `data-color` attribute)

### JavaScript Features
- **Intersection Observer**: Triggers animations when elements scroll into view
- **Dynamic hover effects**: Reads `data-color` from project cards, applies gradient on hover
- **Smooth scrolling**: Navigation links and CTA button scroll to sections
- **Event delegation**: Efficient event handling for multiple cards

### Customization Points
- **Personal info**: Update hero text in `index.html` (lines 24-30)
- **Projects**: Edit project cards in `index.html` (lines 48-86), update `data-color` attributes
- **Color scheme**: Modify gradient colors in `styles.css` (search for hex values)
- **Animations**: Adjust keyframes and timing in `styles.css`, observer options in `main.js`
- **Contact action**: Replace alert in `main.js` (line 86) with email/form functionality

### Tech Stack
- **Vanilla HTML/CSS/JavaScript** - No frameworks
- **Vite** - Development server and build tooling only
- **Intersection Observer API** - Scroll-triggered animations
- **CSS Grid & Flexbox** - Layout
- **CSS Keyframe Animations** - All motion effects

## Project Context
This is a personal portfolio website template with placeholder content meant to be customized with your own information, projects, and styling preferences.
