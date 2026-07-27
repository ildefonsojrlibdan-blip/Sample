# How to publish the portal and get your web address

The portal is finished, but it currently lives only as files in your workspace.
Publishing requires **your** account with a hosting provider — that step needs your
login, so it has to be done by you. Each option below is free and takes 2–10 minutes.

---

## Option 1 — Netlify Drop  ·  fastest, ~2 minutes, no account needed to start

Best if you want a live link **today** to show the district office.

1. Download `tboli-east-rup.zip` from your workspace and unzip it. You will have a
   folder called `site`.
2. Go to **https://app.netlify.com/drop**
3. Drag the **`site` folder** onto the page.
4. Wait about 20 seconds.

**Your address will look like:** `https://cheerful-pastry-a1b2c3.netlify.app`

To get a tidier name, create a free Netlify account and use *Site configuration →
Change site name* to make it something like:

`https://tboli-east-rup.netlify.app`

> Drag the **folder itself**, not the files inside it, and not the .zip.

---

## Option 2 — GitHub Pages  ·  best for a permanent official site

Best if the district wants version history and a stable, long-term home.

1. Create a free account at **https://github.com** (or use the district's).
2. Click **New repository**. Name it `tboli-east-rup`. Set it to **Public**. Create it.
3. On the new repo page click **uploading an existing file**.
4. Unzip the download and drag **everything inside the `site` folder** —
   `index.html`, `README.md`, the `assets` folder, and the rest — into the browser.
   (Upload the *contents* of `site`, not the `site` folder itself.)
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under *Build and deployment* → *Source*, choose
   **Deploy from a branch**. Branch: `main`, folder: `/ (root)`. Click **Save**.
7. Wait 1–2 minutes and refresh the page.

**Your address will be:** `https://YOUR-USERNAME.github.io/tboli-east-rup/`

A `.nojekyll` file is already included so GitHub serves the `assets` folder correctly.

---

## Option 3 — Cloudflare Pages  ·  fastest loading in the Philippines

1. Sign up at **https://pages.cloudflare.com**
2. Choose **Upload assets** (or connect the GitHub repo from Option 2).
3. Upload the contents of the `site` folder.
4. Leave the build command **empty**. Output directory: `/`

**Your address will be:** `https://tboli-east-rup.pages.dev`

---

## Option 4 — DepEd server / official domain

If the Schools Division has web hosting, give your ICT officer the `site` folder and
ask them to copy its contents into the web root (often `public_html` or `www`).

The portal is plain HTML, CSS and JavaScript. It needs **no** PHP, database, Node.js
or special server configuration. All paths are relative, so it works in a subfolder
too — for example `https://depedsouthcotabato.ph/tboli-east-rup/`.

---

## Custom domain (optional)

All three free hosts support a custom domain at no extra cost, such as
`research.tbolieast.deped.gov.ph`. You would need to:

1. Ask the domain owner (DepEd ICT for a `deped.gov.ph` address) to add a DNS record
   pointing to your host.
2. Add the domain in the host's dashboard under *Domain settings*.

HTTPS certificates are issued automatically and free on all three.

---

## Before you go public — a short checklist

The portal is complete, but three items need real values and one needs securing:

- [ ] **Replace the placeholder phone number.** `assets/js/data.js` has
      `phone:'(083) 000-0000'` — update it with the real district office number.
- [ ] **Confirm the email address.** It is currently
      `tbolieast.research@deped.gov.ph`. Change it in `data.js` if that mailbox
      does not exist.
- [ ] **Confirm the office address** line in `data.js`.
- [ ] **Secure or remove `admin.html`.** It authenticates in the browser only and
      grants no real privileges, but the page should not be publicly reachable on a
      live government site. Either delete it before uploading, or place it behind
      DepEd Google Workspace SSO or Cloudflare Access. See `README.md` → *Going to
      production*.
- [ ] Optionally swap the AI-generated cultural images for official district
      photographs — same filenames in `assets/img/hero/`, no code changes needed.

---

## After publishing

Send the address to your school research coordinators, and consider adding it to the
district memorandum recommended in the BERF 2025 action plan, so schools consult the
portal before drafting their SIPs and AIPs.

To update content later, edit `assets/js/data.js` and re-upload that one file.
