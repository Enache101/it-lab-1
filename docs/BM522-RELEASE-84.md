# BM522 Exam Preparation release 84

- Published 12 December 2026 at https://itlab.florinenache.com/. Keep this address and its QR codes for existing students.
- Site source commits: `6d857f8b415187756646f35e20d3440809fc67ef` (release 83) and `fb7b4ed69b79f6acef984d1cbce8f73f262e3c0f` (release 84). Release 84 corrected initial home document markup, applied the academic red styling to the live homepage, and added verified metadata.
- App name BM522 Exam Preparation, subtitle Project Management. Academic red, white and charcoal, with an original icon. Added “Learn · Practise · Achieve” and “Built by a student, for students.”
- Updated menus, PWA install metadata and favicon, sharing cards, the ParkRide guide and role pages, and the downloadable PDF branding. Added About with the intended LSST/BNU audience and independent status. No institutional logos were used.
- Retained ParkRide, mind maps, flashcards, question banks, the 60-question practice and the 90-minute mock. The service-worker cache family, PWA identity and scope, existing route paths, progress keys, and QR images remain in use. Green Helper still uses its original styles.
- Verified public desktop and 390px mobile-width rendering, two-letter `sc` suggestions, `srum` correction, 73 PDF catalogue results, the Scrum PDF through Green Helper, the 90-minute mock entry point, and About. Existing PDF bodies matched the previous source after excluding branding lines. Device-level upgrade testing on an existing iPhone/Edge installation and Microsoft Store certification are open.
- Owner review photos are live browser captures (desktop and 390px mobile layout). The private dashboard and Mr. PC Doctor were outside this release.

## Search visibility checklist

- [x] Use “BM522 Exam Preparation” as the phrase to give students. Track “BM522 Project Management”, “BM522 ParkRide” and “BM522” separately. Use the full app name for spoken directions because the module code alone is broader.
- [x] Publish the name in the page title, H1, visible copy and WebSite structured data. Set a canonical URL, sitemap, robots and social preview metadata.
- [ ] In Google Search Console and Bing Webmaster Tools, verify the live public property, submit its sitemap and inspect the home URL. Record the account role, date and indexing status in this checklist without recording credentials.
- [ ] Record impressions, clicks, click-through rate and average position for the tracked phrases monthly. Improve results titles or excerpts where students see the site but rarely open it.
- [ ] Give high-value lessons standalone, indexable URLs with descriptive titles and real internal links where appropriate. Start with the ParkRide case study, the 90-minute mock overview and a sample practice page. Keep existing hash links working.
- [ ] Improve the mobile reading and loading experience. Measure Core Web Vitals and check readable tap targets. Seek relevant links from permitted student resources and project pages.
- [ ] Prepare Microsoft Store package after the public release check and validate a Windows install once the Partner Center app identity is available.

## Source file inventory

```text
A	.gitattributes
A	dist/assets/bm522-brand.css
A	dist/assets/bm522-share.png
M	dist/assets/green-helper.js
M	dist/assets/predictive-search-v2.js
M	dist/assets/search-catalogue.js
M	dist/assets/smart-search.js
A	dist/icons/bm522-180.png
A	dist/icons/bm522-192.png
A	dist/icons/bm522-512.png
M	dist/index.html
M	dist/manifest.webmanifest
M	dist/parkride-guide/index.html
M	dist/parkride-guide/pdf/bm522-about-bm522.pdf
M	dist/parkride-guide/pdf/bm522-agile-example.pdf
M	dist/parkride-guide/pdf/bm522-agile-fit.pdf
M	dist/parkride-guide/pdf/bm522-agile.pdf
M	dist/parkride-guide/pdf/bm522-cost.pdf
M	dist/parkride-guide/pdf/bm522-example.pdf
M	dist/parkride-guide/pdf/bm522-fit.pdf
M	dist/parkride-guide/pdf/bm522-governance.pdf
M	dist/parkride-guide/pdf/bm522-kanban-example.pdf
M	dist/parkride-guide/pdf/bm522-kanban-fit.pdf
M	dist/parkride-guide/pdf/bm522-kanban.pdf
M	dist/parkride-guide/pdf/bm522-lean-example.pdf
M	dist/parkride-guide/pdf/bm522-lean-fit.pdf
M	dist/parkride-guide/pdf/bm522-lean.pdf
M	dist/parkride-guide/pdf/bm522-meet-team.pdf
M	dist/parkride-guide/pdf/bm522-methodologies.pdf
M	dist/parkride-guide/pdf/bm522-parkride-overview.pdf
M	dist/parkride-guide/pdf/bm522-pmbok-example.pdf
M	dist/parkride-guide/pdf/bm522-pmbok-fit.pdf
M	dist/parkride-guide/pdf/bm522-pmbok.pdf
M	dist/parkride-guide/pdf/bm522-prince2-example.pdf
M	dist/parkride-guide/pdf/bm522-prince2-fit.pdf
M	dist/parkride-guide/pdf/bm522-prince2.pdf
M	dist/parkride-guide/pdf/bm522-quality.pdf
M	dist/parkride-guide/pdf/bm522-risk.pdf
M	dist/parkride-guide/pdf/bm522-scheduling.pdf
M	dist/parkride-guide/pdf/bm522-scope.pdf
M	dist/parkride-guide/pdf/bm522-screening.pdf
M	dist/parkride-guide/pdf/bm522-scrum-example.pdf
M	dist/parkride-guide/pdf/bm522-scrum-fit.pdf
M	dist/parkride-guide/pdf/bm522-scrum.pdf
M	dist/parkride-guide/pdf/bm522-sixsigma-example.pdf
M	dist/parkride-guide/pdf/bm522-sixsigma-fit.pdf
M	dist/parkride-guide/pdf/bm522-sixsigma.pdf
M	dist/parkride-guide/pdf/bm522-stakeholders.pdf
M	dist/parkride-guide/pdf/bm522-waterfall-quiz.pdf
A	dist/parkride-guide/pdf/bm522-waterfall-workbook.pdf
M	dist/parkride-guide/pdf/bm522-waterfall.pdf
M	dist/parkride-people/index.html
M	dist/parkride-team-pdfs/aisha.pdf
M	dist/parkride-team-pdfs/alex.pdf
M	dist/parkride-team-pdfs/benefit-owner.pdf
M	dist/parkride-team-pdfs/casey.pdf
M	dist/parkride-team-pdfs/ceo.pdf
M	dist/parkride-team-pdfs/cfo.pdf
M	dist/parkride-team-pdfs/change-authority.pdf
M	dist/parkride-team-pdfs/community-and-regulators.pdf
M	dist/parkride-team-pdfs/council-executive.pdf
M	dist/parkride-team-pdfs/customers-and-users.pdf
M	dist/parkride-team-pdfs/daniel.pdf
M	dist/parkride-team-pdfs/developers-and-testers.pdf
M	dist/parkride-team-pdfs/ellie.pdf
M	dist/parkride-team-pdfs/engineers-and-installation-specialists.pdf
M	dist/parkride-team-pdfs/hr-and-business-support.pdf
M	dist/parkride-team-pdfs/imani.pdf
M	dist/parkride-team-pdfs/jo.pdf
M	dist/parkride-team-pdfs/leah.pdf
M	dist/parkride-team-pdfs/mia.pdf
M	dist/parkride-team-pdfs/morgan.pdf
M	dist/parkride-team-pdfs/nadia.pdf
M	dist/parkride-team-pdfs/operations-manager.pdf
M	dist/parkride-team-pdfs/priya-shah.pdf
M	dist/parkride-team-pdfs/producer-reviewer-and-approver.pdf
M	dist/parkride-team-pdfs/project-assurance.pdf
M	dist/parkride-team-pdfs/project-board.pdf
M	dist/parkride-team-pdfs/project-support.pdf
M	dist/parkride-team-pdfs/reece.pdf
M	dist/parkride-team-pdfs/risk-owner-and-actionee.pdf
M	dist/parkride-team-pdfs/robin.pdf
M	dist/parkride-team-pdfs/sam.pdf
M	dist/parkride-team-pdfs/senior-supplier.pdf
M	dist/parkride-team-pdfs/senior-user.pdf
M	dist/parkride-team-pdfs/team-manager.pdf
M	dist/parkride-team-pdfs/tom.pdf
M	dist/release.txt
M	dist/sw.js
```
