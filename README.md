# Tboli East District — Research Utilization Portal

Official digital repository and dissemination platform for research, action research,
innovation projects and research utilization activities of **Tboli East District**,
Schools Division of South Cotabato, Department of Education — Region XII SOCCSKSARGEN.

The portal is the implementation of the innovation recommended in the district's own
BERF 2025 study: *Profiling, Facilitating, and Hindering Factors in the Integration of
Completed Action Research into the Annual Implementation Plan in Tboli East District:
Towards the Development of Research Utilization Portal* (Libdan & Sabod, 2025).

---

## Quick start

The portal is a self-contained static site. No build step, no dependencies to install.

**Open locally**

```bash
cd site
python3 -m http.server 8000
# then browse to http://localhost:8000
```

> Use a local server rather than double-clicking `index.html`. Google Drive document
> previews and some browser features are blocked on the `file://` protocol.

**Publish for free**

| Host | How |
|---|---|
| GitHub Pages | Push the `site/` folder to a repo → Settings → Pages → deploy from branch |
| Netlify | Drag the `site/` folder onto app.netlify.com/drop |
| Cloudflare Pages | Connect the repo, leave build command empty, output directory `site` |
| DepEd web server | Copy the `site/` folder into the web root |

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Homepage — hero slideshow, supervisor's message, mission/vision, statistics, agenda cards, AI search |
| `about.html` | District research program, legal basis, mechanism, featured researchers, all 28 schools |
| `agenda.html` | The four BERA themes + live AI classifier demo + collections per theme |
| `repository.html` | Full repository with 9 filters, AI search, sort, quick-view modal, CSV export |
| `research.html?id=…` | Single research record — metadata, AI summary, findings, charts, preview, citation |
| `utilization.html` | Utilization register, status indicators, channels, field testimonies, roadmap |
| `dashboard.html` | Analytics — 7 charts, heat map, leaderboard, trends, full data table, exports |
| `impact.html` | Impact evidence with before/after comparisons and success stories |
| `congress.html` | Research congress participation, presentation ladder, district calendar |
| `gallery.html` | Photo albums with lightbox, plus cultural heritage gallery |
| `publications.html` | Completed research, policy briefs, proceedings, auto-generated infographics |
| `downloads.html` | Templates and forms — generates real downloadable files; DepEd issuances link to source |
| `contact.html` | District contact details, map, enquiry form, FAQ |
| `admin.html` | Admin portal — upload, Drive sync, records, roles, backup/restore, visitor analytics |

---

## Editing content

**All content lives in one file: `assets/js/data.js`.** No HTML editing is required
to add research, update statistics or change contact details.

```js
const RESEARCH = [ … ];        // repository records
const SCHOOLS = [ … ];         // the 28 schools and their research counts
const UTILIZATION = [ … ];     // utilization evidence register
const IMPACT = [ … ];          // before/after impact evidence
const RESEARCHERS = [ … ];     // researcher profile cards
const STATS = [ … ];           // homepage counters (verified figures)
const PENDING_STATS = [ … ];   // counters shown as "awaiting encoding"
const POLICY_BRIEFS = [ … ];   // adopted policy briefs
const GALLERY = [ … ];         // gallery photographs and captions
const DISTRICT = { … };        // district name, officials, address, email
```

### Adding a research record

```js
{
  id:'RUP-2026-012',
  driveId:'<the file ID from the Drive share link>',
  title:'…',
  authors:['Surname, First Name, Position'],
  school:'Lusok Integrated School',
  year:2026,
  agenda:'curriculum',              // governance | curriculum | hrd | child
  theme:'Teaching and Learning',
  type:'Action Research',
  funding:'School-Based',
  gradeLevel:'Grade 5',
  learningArea:'Mathematics',
  design:'One-Group Pre-test / Post-test',
  keywords:['…'],
  abstract:'…',
  findings:['…'],
  stats:{ n:20, pre:11.75, post:25.01, preLabel:'Fair', postLabel:'Excellent', scale:'30-item test' },
  utilization:{ status:'Implemented', evidence:['…'] }   // Implemented | Ongoing | For Scaling | Institutionalized
}
```

Everything else — filters, charts, counters, the leaderboard, the citation, the
search index and the recommendation engine — updates automatically.

### Replacing the cultural images

The landscape and cultural images are **artistic renderings created for this site**,
not documentary photographs of specific places or people. To use official district
photography, simply overwrite the files (keep the same names):

```
assets/img/hero/lake-holon.jpg        assets/img/hero/dancers.jpg
assets/img/hero/mt-melibingoy.jpg     assets/img/hero/instruments.jpg
assets/img/hero/tnalak.jpg            assets/img/hero/traditional-house.jpg
assets/img/hero/researchers.jpg       assets/img/hero/tribe.jpg
```

Recommended size: 1600 × 900 px or larger, JPEG, under 500 KB each.

The 11 photographs in `assets/img/gallery/` are the district's **real** Division
Research Congress photographs, downloaded from the Drive album.

---

## Data provenance

Content was extracted from the district's five Google Drive folders. Nothing on
the portal is invented — figures with no source record are labelled *pending*
rather than filled with plausible numbers.

| Folder | Contents | Indexed |
|---|---|---|
| `13RZyvnEVW6…` | Completed Action Research SY 2025–26 | 6 manuscripts |
| `1NYipMoRcfmg…` | Completed Action Research SY 2024–25 | 3 manuscripts |
| `1CoDwVYxe0E2…` | BERF Completed Research | 2 documents |
| `18Kx7WNRqlBy…` | Division Research Congress Pictures | 11 photographs |
| `1cljZYTX6sGX…` | Utilized and Adopted Action Research | 5 policy briefs |

Key verified figures (Tables 1–3, BERF 2025 study): 28 schools · 8 research-active ·
17 completed action research · 4 integrated into the AIP (23.5%) · themes
Teaching and Learning 7, Human Resource 4, Child Protection 3, Governance 3.

---

## AI features

All AI runs **client-side in the browser**. No API key, no server, no data leaves
the user's device — appropriate for a government site handling school data.

| Feature | Implementation |
|---|---|
| AI-powered search | TF-IDF vector ranking with education-domain synonym expansion |
| Automatic keyword extraction | TF-IDF top-term selection |
| Research recommendations | Cosine similarity + agenda/school affinity weighting |
| Duplicate title detection | Character trigram Jaccard similarity |
| Automatic categorisation | BERA signal-vocabulary scoring across the four themes |
| AI-generated summaries | Extractive summarisation with position and cue-phrase weighting |
| Metadata generation | Combined extraction with grade level and learning area inference |
| Trend analysis | Keyword frequency and recency analysis across years |

To upgrade to a large language model later, replace the functions in
`assets/js/app.js` (`aiSearch`, `summarize`, `categorize`) with API calls — the
rest of the interface is unchanged.

---

## Going to production

The portal ships complete and usable today. Three features are demonstrations
that need a backend before public launch:

**1. Administrator login** — `admin.html` authenticates in the browser only and
grants no real privileges. Before deployment, put the page behind DepEd Google
Workspace SSO, Cloudflare Access, or a server-side session. Never rely on the
demo credentials.

**2. Live Drive synchronisation** — folder contents are currently indexed into
`data.js`. For automatic sync, publish a Google Apps Script bound to the district
Drive account:

```js
function doGet() {
  const folders = ['13RZyvnEVW6-T5iohRMg0BEfxunxguFpE' /* …others… */];
  const out = [];
  folders.forEach(id => {
    const it = DriveApp.getFolderById(id).getFiles();
    while (it.hasNext()) {
      const f = it.next();
      out.push({ folder:id, id:f.getId(), name:f.getName(),
                 modified:f.getLastUpdated(), size:f.getSize() });
    }
  });
  return ContentService.createTextOutput(JSON.stringify(out))
                       .setMimeType(ContentService.MimeType.JSON);
}
```

Deploy as a web app ("Anyone" access), then fetch that URL from the portal to
refresh the index.

**3. Research upload** — the form validates and previews but does not transmit.
Point it at a Google Form, an Apps Script `doPost`, or a small server endpoint.

**Visitor analytics** — the admin counter is per-browser. For district-wide
statistics add a privacy-respecting service such as Plausible or Umami.

---

## Accessibility & technical notes

- **WCAG 2.1 AA**: verified contrast in both themes, skip link, keyboard-operable
  navigation, lightbox and modals, labelled form controls, alt text on all images,
  visible focus rings, one `<h1>` per page, `prefers-reduced-motion` respected.
- **Responsive**: verified with no horizontal overflow at 390 px, 768 px and 1440 px.
- **Dark mode**: full theming, remembered in `localStorage`, follows the OS setting
  on first visit.
- **Performance**: no framework, no build. Chart.js loads from CDN only on the pages
  that draw charts. Images lazy-load below the fold.
- **SEO**: descriptive titles, meta descriptions, Open Graph tags, canonical URL,
  `GovernmentOrganization` structured data.
- **Progressive enhancement**: content is visible even if JavaScript fails; reveal
  animations only apply once scripts are running.
- **Print**: navigation and controls are suppressed; counters and content are
  expanded so any page saves cleanly to PDF.
- **Export**: repository, analytics, utilization register and bibliography all export
  to CSV (opens directly in Excel); any page prints to PDF.

---

## Credits

Research and data: **Ildefonso E. Libdan, Jr.** (Master Teacher I, District Research
Coordinator) and **Marianne M. Sabod** (Public Schools District Supervisor), with the
teacher-researchers of Tboli East District.

Anchored on DepEd Order No. 39, s. 2016 (Basic Education Research Agenda),
DepEd Order No. 16, s. 2017 (Research Management Guidelines), DepEd Order No. 13,
s. 2015, and DepEd Order No. 09, s. 2021.

© Tboli East District, Schools Division of South Cotabato, Department of Education.
