# Technical Documentation — Assignment 3

This document explains **what changed** from Assignment‑2, **how** the new API integrations and advanced features are built, and **why** the implementation choices align with the rubric.

---

## 1) How It's Built

### 1.1 Stack & Approach
- **HTML** for semantic structure with API widget containers and interactive controls
- **CSS** (Flexbox + Grid + CSS variables) for responsive layouts, animations, and dynamic UI states
- **JavaScript** for API integrations (GitHub, Weather, Quotes, Images), advanced filtering & sorting, state management, and form validation
- **No build tooling** (no bundlers, frameworks, or package installs)

### 1.2 API Architecture
- **REST API integration** using native Fetch API with async/await
- **Error boundaries** with try/catch blocks and graceful degradation

### 1.3 Styling & Theming
- CSS Variables extended for new components (API cards, notifications, auth widgets)
- **Component-specific styles**: `.api-card`, `.notification`, `.auth-widget`, `.filter-btn`

---

## 2) Why It's Built That Way

### 2.1 API Integration Decisions
- **GitHub API** chosen for relevance (showcasing actual work) and no auth requirement
- **Open-Meteo Weather API** selected for reliability and no API key requirement

### 2.2 Complex Logic Rationale
- **Combined filter-then-sort** algorithm: Filter array → Sort results → Update DOM once (minimize reflows)
- **Real-time form validation** provides immediate feedback with character counter color coding

### 2.3 Performance Optimizations
- **Lazy loading images** reduces initial page weight 
- **Intersection Observer** for scroll animations uses less CPU than scroll listeners

---

## 3) Code Structure

### Current Layout (as submitted)

```
assignment-3/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   images and media
└── docs/
    ├── ai-usage-report.md
    └── technical-documentation.md
```

**File roles**
- **README.md** — Project overview, installation guide, and feature documentation
- **index.html** — All sections including Live Data section with API widgets, auth controls, and enhanced project filters
- **css/styles.css** — Extended with API component styles, notification system, loading states, and performance optimizations
- **js/script.js** — API integration functions, filtering & sorting algorithms, and performance utilities
- **assets/images/** — All visual media (profile & projects)
- **docs/** — Comprehensive documentation

---

## 4) Key Feature Implementations

### 4.1 GitHub API Integration
### 4.2 Advanced Filtering & Sorting

---

## 5) Performance Optimizations

### 5.1 Measured Results
### 5.2 CSS Performance

---

## 6) Extending the Project

### Adding New APIs
1. Create fetch function following pattern with try/catch
2. Add HTML container in Live Data section
3. Style with `.api-card` or create custom component
4. Call in `DOMContentLoaded` event

---

## 7) Design Principles Recap

- **Clarity over cleverness**: Readable code with descriptive names
- **Single responsibility**: Each function does one thing well
- **DRY principle**: Reusable validation and API patterns

