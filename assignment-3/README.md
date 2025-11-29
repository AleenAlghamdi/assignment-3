# Assignment 3 - Personal Portfolio


A responsive, **HTML/CSS/JavaScript** portfolio with live API integrations, advanced filtering, state management, and performance optimizations. This builds on Assignments 1 & 2 and follows the requirements of Assignment 3


## Project Description
This portfolio showcases technical skills through an interactive, data-driven interface:
- **Live API Integration**: GitHub repositories, real-time weather, inspirational quotes, and dynamic images
- **Advanced Interactions**: Combined filter + sort system, login/logout simulation, show/hide toggles
- **State Management**: Centralized AppState with sessionStorage for theme, auth, and form data
- **Performance Optimized**: Lazy-loaded images, debounced operations, GPU-accelerated animations
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Error Recovery**: Multi-tier API fallbacks, offline content, graceful degradation


**Tech stack:** HTML, CSS, and a tiny JS file for theme toggling


**Structure (key files):**
```
README.md
index.html
css/
  styles.css
js/
  script.js
assets/
  images and media
docs/
  ai-usage-report.md      
  technical-documentation.md 
```

## Setup — Run Locally

### Open the file directly
1. Download or clone the repository
2. Double‑click `index.html` to open it in your browser 
   *(Works because all assets are relative paths. No build step required)*

## How to Use / Modify
- Edit content and sections in `index.html`
- Adjust colors, spacing, and layout in `css/styles.css` (CSS variables are defined for both light and dark modes)
- Update GitHub username in `js/script.js` (line ~105)
- Change weather location coordinates in `js/script.js` (line ~160)
- API integration, state management, and validation logic in `js/script.js`

## Short Summary of AI Use
I used AI as a **learning tool while maintaining full understanding**:
- **API Integration**: I researched endpoints and designed UI; AI helped with error handling patterns which I modified and tested
- Helped refine **responsive grid behavior** (projects wrapping, skill chips centering) and **dark‑mode surface colors** for better contrast and consistency
- Assisted with **section organization** (this file), while I verified and edited the output to fit my style and the course rubric
- **Debugging**: I found and fixed API issues; AI helped with alternative solutions after my research

> I iterated on AI suggestions, tested visually (desktop & mobile), and kept only changes that improved readability, accessibility, and maintainability


