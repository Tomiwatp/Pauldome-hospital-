# Pauldome Hospital (P1000 Capstone, Project 3: Hospital and Medical Appointment Website)

A professional website for a fictional hospital, built with semantic HTML5, custom CSS3 (French navy, cornflower and red), Bootstrap 5 and vanilla JavaScript. All data is fictional; there are no real patient records and no backend.

**Live site:** _add your GitHub Pages / Netlify / Vercel link here_
**Screenshots:** _add screenshots here_

## Features (brief checklist)
- Homepage, About, Departments, Doctors, Appointments and Contact sections, with responsive navigation and footer
- 8 medical departments and 10 doctor profiles (profile pop-up with bio, languages and clinic days)
- Medical services, opening hours (with a live "open now" status), FAQs (accordion) and an emergency contact section
- Appointment form: patient name, department, doctor, date and time, all validated (name letters only, Nigerian phone format, doctor must work that weekday, no Sundays, no past dates, up to 60 days ahead)
- Simulated booking confirmation with a reference number and calendar download (.ics)
- Bonus: doctor filtering (department chips and search), interactive appointment interface (doctor-aware quick-pick days, live time slots, taken slots disabled, visit summary, cancel bookings)
- Accessible forms: labels, error messages, focus management, keyboard use, skip link, reduced-motion support

## Technologies
HTML5, CSS3, Bootstrap 5.3 (CDN), JavaScript (ES2020), localStorage

## Structure
```
index.html
css/style.css
js/app.js
README.md
```

## Setup and deploy
Open `index.html` in a browser (internet needed for Bootstrap and fonts), or serve with `npx serve`.
GitHub Pages: push to a repository, then Settings, Pages, deploy from the `main` branch root. Netlify or Vercel: import the repo; no build step.

## Photos (optional)
Doctor portraits and the facility gallery can come from the [Pexels API](https://www.pexels.com/api/).
1. Get a free key and set `PEXELS_API_KEY` in `js/config.js`. Without it, the site uses a built-in set of Pexels photos.
2. Results are cached for 24 hours in localStorage (4 requests per visit at most). The footer credits the photographers and Pexels, as Pexels requires.
3. A key in front-end code is visible to visitors. For production, deploy on Vercel, add the `PEXELS_API_KEY` environment variable and use the included `api/pexels.js` proxy: set `PEXELS_API_KEY: ''` and `PEXELS_PROXY_URL: '/api/pexels'`. Elsewhere, host a similar proxy and set `PEXELS_PROXY_URL` instead.

Not used: VisualDx (a licensed clinical decision-support service with patient-image libraries) and Medicai (a medical-imaging/PACS platform for real patient studies). Both need commercial accounts and real clinical data, which this fictional, no-patient-data project must not use.
