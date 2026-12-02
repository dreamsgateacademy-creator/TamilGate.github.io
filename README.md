# Dreams Gate Academy – Website

**Learn Today. Lead Tomorrow.**

This is the official website source code for Dreams Gate Academy. It is built with plain HTML, CSS and JavaScript (no frameworks, no paid services) and is ready to host **free on GitHub Pages**.

> Everything here costs ₹0: GitHub (free account), GitHub Pages (free hosting), Google Forms + Google Sheets (free enquiries), YouTube (free videos), Google Fonts (free).

---

## 1. Folder structure

```
dreams-gate-academy/
├── index.html               Home page
├── about.html               About Us + founder section
├── courses.html             All courses (4 categories)
├── gate-preparation.html    GATE EE & IN guide
├── bhel-psu.html            PSU & BHEL preparation
├── higher-education.html    Guidance after 10th & 12th (tabs, pathways, 10-part series)
├── study-materials.html     Study materials & digital books
├── youtube.html             YouTube channel & videos
├── blog.html                Blog list with category filters
├── contact.html             Enquiry form, WhatsApp, email, social links
├── privacy.html             Privacy policy
├── 404.html                 "Page not found" page
├── blog/
│   ├── verify-official-notifications.html
│   ├── choosing-a-college.html
│   └── post-template.html   ← copy this to write a new article
├── css/
│   ├── style.css            Colours, fonts and all components
│   └── responsive.css       Tablet & desktop layouts
├── js/
│   ├── config.js            ★ YOUR CONTACT DETAILS & LINKS (edit this)
│   ├── content.js           ★ ANNOUNCEMENTS, VIDEOS, BOOKS, BLOG LIST (edit this)
│   └── main.js              Website engine (no need to edit)
├── images/                  Logo placeholder, favicon, illustrations, social image
│   └── books/               Book cover images
├── assets/
│   └── samples/             Sample PDF pages
├── sitemap.xml
├── robots.txt
├── .nojekyll                Tells GitHub Pages to serve files as they are
├── README.md                This file
└── MAINTENANCE.md           Step-by-step guide for everyday updates
```

**You will mostly edit only two files:** `js/config.js` and `js/content.js`. The header, footer, WhatsApp button and contact details on every page update automatically from them.

---

## 2. Put the website online with GitHub Pages (free)

### Step 1 – Create a free GitHub account
1. Go to **https://github.com/signup**.
2. Enter your email, create a password and choose a **username** (for example `dreamsgateacademy`). Your website address will use this username, so choose carefully.
3. Verify your email address.

### Step 2 – Create a repository
1. After signing in, click the **+** icon (top-right) → **New repository**.
2. **Repository name:** type exactly `YOUR-USERNAME.github.io`
   (replace YOUR-USERNAME with your actual GitHub username, all lowercase).
   This gives you the address `https://YOUR-USERNAME.github.io/`.
3. Select **Public** (GitHub Pages is free for public repositories).
4. Click **Create repository**.

### Step 3 – Upload the website files
1. Unzip `dreams-gate-academy.zip` on your computer.
2. Open the repository on GitHub and click **Add file → Upload files** (or the link "uploading an existing file").
3. Open the unzipped `dreams-gate-academy` folder, select **everything inside it** (all files and the `css`, `js`, `images`, `assets`, `blog` folders) and drag them into the browser.
   - Upload the *contents* of the folder, so that `index.html` sits at the top level of the repository, not inside another folder.
   - `.nojekyll` is a hidden file. If your computer hides it, it is fine to skip it; the site still works.
4. Scroll down, write a short message such as `First upload`, and click **Commit changes**.

### Step 4 – Turn on GitHub Pages
1. In the repository, click **Settings** → **Pages** (left menu).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose **main** and folder **/ (root)**, then click **Save**.
4. Wait 1–3 minutes and refresh the page. GitHub will show: *"Your site is live at https://YOUR-USERNAME.github.io/"*.

### Step 5 – Get your free website URL
Your website address is:

```
https://YOUR-USERNAME.github.io/
```

Open it on your phone and computer to check everything.

> **Using a different repository name?** If you name the repository something else (e.g. `website`), the address becomes `https://YOUR-USERNAME.github.io/website/`. All links in this site are relative, so it works either way — just use that address in the steps below.

### Step 6 – Replace YOUR-USERNAME in the SEO files
Search-engine tags need your real address. In these files, replace every `YOUR-USERNAME` with your GitHub username:
- `sitemap.xml`
- `robots.txt`
- every `.html` file (the `canonical` and `og:` lines near the top)

**Easiest way:** on your computer, open the folder in the free editor **VS Code** (https://code.visualstudio.com), press `Ctrl + Shift + H` (Find & Replace in all files), type `YOUR-USERNAME` → your username, click **Replace All**, then upload the changed files again (Step 3).

---

## 3. Fill in your details (`js/config.js`)

Open `js/config.js` and fill in the empty quotes:

| Setting | Example of the format |
|---|---|
| `email` | `"yourname@gmail.com"` |
| `whatsappNumber` | `"91XXXXXXXXXX"` – country code 91 + 10-digit number, digits only |
| `phoneDisplay` | `"+91 XXXXX XXXXX"` |
| `address` | `"Street, Town, District, Tamil Nadu – PIN"` |
| `youtubeChannelUrl` | `"https://www.youtube.com/@yourhandle"` |
| `instagramUrl` | `"https://www.instagram.com/yourhandle"` |
| `logoImage` | `"images/logo.png"` (after uploading your logo) |

Until a value is filled in, the website shows a clear "to be added" placeholder and the related button shows a "coming soon" message. Nothing is invented.

---

## 4. Connect the Google Form (free enquiries)

The website has its own professional-looking enquiry form. It sends answers to a Google Form, which stores them in Google Sheets.

### A. Create the Google Form
1. Go to **https://forms.google.com** (sign in with a Google account) → **Blank form**.
2. Title: `Dreams Gate Academy – Student Enquiry`.
3. Add these questions **in this order**, all as **Short answer** (simplest and most reliable):
   1. Student name
   2. Email
   3. Mobile number
   4. District
   5. Qualification
   6. Interested course
   7. Message (use **Paragraph**)
4. **Settings** → *Responses* → make sure **"Collect email addresses"** is **off** and **"Restrict to users in your organisation"/"Requires sign in"** is **off**. (Otherwise the website cannot submit.)
5. **Responses** tab → click the green Sheets icon → **Create a new spreadsheet**. All enquiries will now appear in Google Sheets. Turn on email alerts with the ⋮ menu → **Get email notifications for new responses**.

### B. Find the form's codes
1. Click the ⋮ menu (top-right of the form editor) → **Get pre-filled link**.
2. Type a sample answer in every question (e.g. `NAME`, `EMAIL`, `MOBILE`…) and click **Get link** → **Copy link**.
3. Paste the link into Notepad. It looks like:
   ```
   https://docs.google.com/forms/d/e/1FAIpQLSc...xyz/viewform?usp=pp_url&entry.123456789=NAME&entry.987654321=EMAIL&...
   ```
4. The part `https://docs.google.com/forms/d/e/1FAIpQLSc...xyz/` is your form address. Replace `viewform` with `formResponse`.
5. Each `entry.NUMBER=ANSWER` tells you which code belongs to which question.

### C. Put the codes in `js/config.js`
```js
googleForm: {
  formActionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc...xyz/formResponse",
  fields: {
    name:          "entry.123456789",
    email:         "entry.987654321",
    mobile:        "entry.111111111",
    district:      "entry.222222222",
    qualification: "entry.333333333",
    course:        "entry.444444444",
    message:       "entry.555555555"
  }
},
```
Upload the updated `js/config.js`, submit a test enquiry on the website, and check that it appears in the Google Sheet.

> Note: because Google Forms is a free service on a different website, the site cannot read Google's reply; it shows "Thank you" once the enquiry is sent. Always do one test after setup.

---

## 5. Update the website later

1. Open your repository on GitHub.
2. Click the file you want to change (e.g. `js/content.js`) → click the **pencil ✏️ icon**.
3. Make the change → **Commit changes**.
4. The live website updates automatically within 1–3 minutes. (If you don't see the change, refresh with `Ctrl + F5`.)

To replace or add images/PDFs: open the folder (e.g. `images/books`) → **Add file → Upload files**.

See **MAINTENANCE.md** for exact steps for courses, PDFs, videos, announcements, contact details and articles.

---

## 6. Submit the sitemap to Google Search Console (free)

1. Go to **https://search.google.com/search-console** and sign in.
2. Click **Add property** → choose **URL prefix** → enter `https://YOUR-USERNAME.github.io/`.
3. Verify ownership with the **HTML file** method:
   - Download the small `googleXXXX.html` file Google gives you.
   - Upload it to the top level of your repository (same place as `index.html`).
   - Wait a minute, then click **Verify**.
4. In the left menu, open **Sitemaps**, type `sitemap.xml` and click **Submit**.
5. Use **URL Inspection** → **Request indexing** for your home page.

Google usually takes days to weeks to show a new site in search results. No one can guarantee rankings; regular, useful content (blog articles, guidance pages and YouTube videos linking to the site) helps the most.

---

## 7. Connect a custom domain later (optional)

The website works fully without buying a domain. If you later buy one (e.g. `dreamsgateacademy.in`) from any domain registrar:

1. GitHub repository → **Settings → Pages → Custom domain** → enter `www.yourdomain.in` → **Save**. (GitHub adds a `CNAME` file to the repository.)
2. In your domain registrar's **DNS settings**, add:
   - A **CNAME** record: host `www` → value `YOUR-USERNAME.github.io`
   - For the bare domain (`yourdomain.in`), four **A** records pointing to GitHub Pages:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Wait for DNS to update (can take up to 24–48 hours), then tick **Enforce HTTPS** in Settings → Pages.
4. Replace `https://YOUR-USERNAME.github.io/` with `https://www.yourdomain.in/` in `sitemap.xml`, `robots.txt` and the HTML files, and add the new address in Google Search Console.

Check GitHub's current documentation ("Managing a custom domain for your GitHub Pages site") before making DNS changes, in case the addresses have been updated.

---

## 8. What is still a placeholder

Replace these when you have them (nothing has been invented):

- [ ] Official logo → upload to `images/`, set `logoImage` in `js/config.js`
- [ ] Founder photo, name and biography → `about.html` (search for `REPLACE`)
- [ ] YouTube channel URL, WhatsApp number, email, Instagram, address → `js/config.js`
- [ ] Course durations, modes, fees, batch status → `courses.html`
- [ ] Registration form link → `registrationFormUrl` in `js/config.js`
- [ ] Book covers, sample PDFs, purchase links → `js/content.js`
- [ ] Real, verified announcements → `js/content.js`
- [ ] `YOUR-USERNAME` in sitemap, robots and HTML files

## 9. Notes on the design

- Colours: navy `#0b2545`, teal `#0e8c86`, white, light grey `#f4f6f9`, orange highlights `#f28c28` — change them once in `css/style.css` (`:root`).
- Fonts: Sora (headings) and Inter (body) from free Google Fonts, with system-font fallback.
- Images are original SVG illustrations — no copyrighted stock photos.
- Videos use a lightweight "click to play" embed so pages stay fast.
- Accessible: keyboard navigation, skip link, labelled forms, good colour contrast.
- The enquiry form validates Indian mobile numbers and includes a privacy consent checkbox and a spam trap.
