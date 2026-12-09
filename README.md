# Travel Around The World

A premium, responsive travel-discovery website built as a front-end university project. It introduces selected destinations, offers local trip-planning tools, and demonstrates interactive web design using HTML, CSS and vanilla JavaScript.

## Features

- Cinematic hero section and responsive navigation
- Six curated destination cards with live search and category filters
- Destination detail modals and locally saved favorites
- Stylized interactive globe with selectable destination pins
- Trip planner with illustrative itinerary and budget estimate
- Rule-based local travel guide (not a connected AI model)
- Responsive image gallery with lightbox navigation
- Dark mode, local preferences and mobile menu
- Contact form validation (demo only)
- Testimonial carousel and interactive FAQ accordion
- Reading progress indicator; no blocking intro loader
- Testimonial carousel and interactive FAQ accordion
- Reading progress indicator; no blocking intro loader
- Scroll reveal, animated counters and back-to-top control

## Technologies

- HTML5
- CSS3 (Grid, Flexbox, custom properties, responsive media queries)
- Vanilla JavaScript
- LocalStorage
- SVG/CSS-based visual effects

No backend, database, booking service, payment processing or live travel API is included.

## Project structure

```text
TRAVEL-AROUND-THE-WORLD/
├── index.html
├── README.md
├── css/
│   ├── style.css
│   ├── components.css
│   └── responsive.css
└── js/
    ├── destinations.js
    ├── storage.js
    ├── globe.js
    ├── planner.js
    ├── assistant.js
    └── script.js
```

## Run locally

1. Extract the project ZIP.
2. Open `index.html` in a modern browser.
3. An internet connection is recommended for remote Unsplash photography and Google Fonts. Core interactions run locally.

## GitHub

Create a repository, then upload the project files while preserving the folder structure. GitHub Pages can host this static website: open repository **Settings → Pages**, select the deployment branch and root folder, then save.

## Important limitations

- Images are loaded from Unsplash URLs and therefore require an internet connection.
- The globe is a stylized visual explorer, not a geographically precise GIS map.
- Travel Guide uses local keyword-based responses; it is not a real generative AI service.
- Trip costs and itinerary suggestions are illustrative only and are not live quotes.
- Contact and newsletter-style interactions are front-end demonstrations; no messages are transmitted or subscriptions registered with a server.
- No hotel booking, flight booking, payments or real-time availability is provided.

## Academic note

This project demonstrates semantic HTML, responsive CSS, DOM manipulation, event handling, form validation, local browser storage and accessible interaction patterns.

## Digital Travel Toolkit (course-inspired extension)
The site includes a new **Travel Smart** section that turns selected ideas from the second-year course book *Internet Applications and Electronic Platforms* (Dr. Maha Fouad Zaghloul, 2026) into travel-focused features rather than creating a separate educational portal:
- A simplified website-loading flow introducing URL, DNS, HTTPS, and website delivery.
- A practical travel cybersecurity checklist covering HTTPS/domain checks, strong passwords, two-step verification, phishing awareness, backups, and public Wi-Fi caution.
- A travel preparation task list with LocalStorage persistence.
- A daily per-person travel budget calculator.

All features run locally in the browser. No backend, account system, payment processing, live booking, or external AI service is included.
