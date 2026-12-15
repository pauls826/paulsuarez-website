# paulsuarez.com

Practice website for Paul Suarez, PMHNP-BC, served by GitHub Pages at https://www.paulsuarez.com.

Pages (each is a folder with `index.html`): home, `adult-adhd-treatment/`, `adhd-medication-management/`, `fees/`, `about/`, `faq/`, `referrals/`. Shared styles live in `assets/site.css`.

ADHD Launchpad: `adhd-launchpad/` is the public video page (in the top nav). Each video is `adhd-launchpad/videos/<slug>.mp4` (720p) with a `<slug>.jpg` cover. It does not link to the patient app at adhd.paulsuarez.com.

Guides: `guides/` is a hub page linked only from the footer ("ADHD guides"); each guide is `guides/<slug>/index.html`. Guides are generated from the medication page template by a build script; add new ones to `sitemap.xml` and the hub. Location and service pages: `adhd-specialist-nyc/`, `adhd-telehealth-new-york/`, `adhd-westchester/`, `adhd-long-island/`, `adhd-evaluation-nyc/`, `new-patients/`. `contact/`, `home/`, `ebook/`, `landing/` and `book-online/` redirect old Wix links to the homepage; `new-patient/` redirects to `new-patients/`.

Analytics: GA4 tag `G-SC7GVJW0EN` (property "Paul A Suarez, MS, PMHNP-BC" under paulsuareznp@gmail.com) is in the `<head>` of each real page, with Google signals and ad personalization off. Clicks on IntakeQ booking links send a `book_appointment` event. Keep the tag off the booking page and anything with patient info.

SEO files: `sitemap.xml` (update when adding pages), `robots.txt`, `llms.txt` (plain-language summary for AI search tools). Each page carries its own title, description, canonical URL and JSON-LD structured data.
