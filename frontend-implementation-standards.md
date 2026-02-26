# Frontend Implementation Standards & Requirements

## 1. Purpose & Scope

This document defines **mandatory rules, constraints, and best practices** for converting UI designs (images or mockups) into production-ready frontend code.

All implementations **must strictly follow this document**.  
If any ambiguity or conflict arises, **this Markdown file takes priority over assumptions**.

---

## 2. Source of Truth

### 2.1 Design Authority
- **Use design from the provided image** as the base source of truth for visuals.
- **If a Figma link is provided**, use Figma as the design source:
  - Implement from the Figma file when a Figma URL is given.
  - **When using Figma, use `page.json`** — the JSON reference of the Figma UI — to drive structure, components, and layout (e.g. for accurate hierarchy and specs).
- When no Figma link is provided, the provided UI image or design mockup is the **single source of truth for visuals**.
- The final UI must match the design as closely as possible in:
  - Layout
  - Proportions
  - Spacing
  - Typography - use values in px 
  - Colors
  - Visual hierarchy
- No redesigns, creative interpretations, or enhancements are allowed

### 2.2 Requirement Authority
- This Markdown file is the **authoritative source** for:
  - Code structure
  - Styling rules
  - Bootstrap usage
  - Responsive behavior
  - Accessibility
  - Performance and SEO standards

---

## 3. File & Folder Structure

### 3.1 Directory Structure
```
Create files according to the below structure: (**Note : Do not create /img folder if "images-data" folder is already present)
/css
  └── styles.css
/js
  └── script.js
/img (Do not create if "images-data" folder is already present)
/assets
/pages
In intital if there is no directory is there create index.html and add html code in this file. 
```



### 3.2 Naming Conventions
- Use lowercase letters only
- Use kebab-case for all files and folders
- Examples:
  - about-us.html
  - hero-section.css

---

## 4. HTML Standards

### 4.1 General Rules
- Always use HTML5 doctype
- Include required meta tags:
  - charset
  - viewport
  - title
  - meta description
- Use semantic HTML5 elements:
  - header, nav, main, section, footer, article

### 4.2 Headings
- Only **one h1 per page**
- Follow proper heading hierarchy
- Do not skip heading levels
- Also use values in pixels.
---

## 5. Bootstrap Usage Rules

### 5.1 Grid System (MANDATORY)
- All layout must use Bootstrap grid:
  - container / container-fluid
  - row
  - col-*
- Mobile-first approach

### 5.2 Prohibited Layout Techniques
- CSS Flexbox for layout
- CSS Grid for layout
- Custom layout positioning

### 5.3 Bootstrap Utility Restrictions
- Do NOT use Bootstrap utility classes such as:
  - d-flex
  - flex-row
  - text-decoration-none
  - text-center
- Create element-specific custom classes instead

---

## 6. Navigation & Responsiveness

### 6.1 Mobile Navigation (MANDATORY)
- Use Bootstrap Offcanvas for header mobile menu
- Hamburger trigger required
- Keyboard accessible
- Proper ARIA attributes

### 6.2 Media Query Rules
- Do not duplicate media queries
- Reuse existing breakpoints
- Only create new queries if necessary
- Align with Bootstrap breakpoints

---

## 7. CSS Standards

### 7.1 Global Variables
```css
:root {
  --primary-color: #000000;
  --secondary-color: #ffffff;
  --font-family-base: Poppins, sans-serif;
}
```

### 7.2 Section Spacing
```css
.section-padding {
  padding-top: 80px;
  padding-bottom: 80px;
}
```

### 7.3 Styling Rules
- No inline CSS
- All styles in styles.css
- Avoid duplicated rules

---

## 8. Images & Assets

### 8.1 Placeholder Images
- Use images from folder named "images-data" .
- and if image is not available in images-data folder  use https://dummyimage.com/
- Match design dimensions and placement

### 8.2 Optimization
- Use loading="lazy"
- Always include alt text and it should be in a lowercase.

---

## 9. JavaScript Rules
- Use JS only when required
- Place code in script.js
- No inline JavaScript
- Keep code modular

---

## 10. Accessibility (WCAG 2.1 AA)

- Semantic HTML first
- Keyboard accessible interactions
- Visible focus states
- Proper color contrast

---

## 11. Performance & SEO

### 11.1 Performance
- Lazy load images
- Minification-ready code

### 11.2 SEO
- One h1 per page
- Proper meta tags
- Semantic structure

---

## 12. Quality Checklist (MANDATORY)

- Visual accuracy matches design
- Bootstrap grid used everywhere
- .section-padding applied correctly
- CSS variables used consistently
- No inline styles or scripts
- No Bootstrap utility shortcuts
- Mobile offcanvas menu implemented
- No duplicate media queries
- Accessibility compliance

---

## 13. Ambiguity Handling

- Choose the simplest valid solution
- Clearly document assumptions
- Never add features not shown in the design

---

## 14. Final Rule

If any conflict exists, **this Markdown file always wins**.
