# Hamza Portfolio

Two deliverables live here:

| Folder | What it is |
|---|---|
| `cv/` | Redesigned CV. `KIGGUNDU_HAMUZA_CV.html` is the source, `KIGGUNDU_HAMUZA_CV.pdf` is the print-ready export. |
| `portfolio/` | Static portfolio website (HTML / CSS / vanilla JS + GSAP). No build step. |

## Run the portfolio locally

Open `portfolio/index.html` in a browser, or serve the folder:

```bash
cd portfolio
npx serve .
```

## Deploy to Vercel

```bash
cd portfolio
npx vercel --prod
```

Vercel detects a static site automatically. Any other static host (Netlify, GitHub Pages, Hostinger) works the same way: upload the contents of `portfolio/`.

The "Download CV" button serves `portfolio/KIGGUNDU_HAMUZA_CV.pdf`. After re-exporting the CV, copy the new PDF from `cv/` into `portfolio/` so the live site stays current.

## Editing content

Everything the site renders comes from one file: `portfolio/assets/js/data.js`.

- **profile** – name, roles for the typewriter, email, phone, GitHub, LinkedIn (add your URL), CV path.
- **stats** – the four hero counters.
- **projects** – one object per project. Add `links: [{ label: "Live Demo", url: "..." }]` for Vercel deployments and set `featured: true` to show the star badge. Category must be `data`, `web`, `mobile` or `java` (these drive the filter buttons).
- **certifications** – name, issuer, date, status and Coursera verify URL.

Certificate scans live in `portfolio/assets/img/certs/` (JPG renders of the Coursera PDFs). Each certification's `image` field points to one; clicking the card or **Verify** opens a pop-up with the scan and a button to the official Coursera verification page. Original PDFs and the raw photo are kept in `_source_docs/` (not part of the site).

Project cover images live in `portfolio/assets/img/covers/`. Harvestly, Group DMS, the Joban Design Library and Eduskill LMS use real screenshots of the live sites; the rest are generated placeholders. Projects with `private: true` show a "Private repo" badge instead of a GitHub link. Replace any cover with a real screenshot using the same file name (1200×750 recommended).

## Re-export the CV PDF

Edit `cv/KIGGUNDU_HAMUZA_CV.html`, then:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="D:\AI ENGINEER\Hamza Portfolio\cv\KIGGUNDU_HAMUZA_CV.pdf" "file:///D:/AI ENGINEER/Hamza Portfolio/cv/KIGGUNDU_HAMUZA_CV.html"
```
