# Website Maintenance Guide – Dreams Gate Academy

All updates can be made directly on GitHub in your browser: open the file → click the **pencil ✏️** → edit → **Commit changes**. The live site updates in 1–3 minutes.

**Golden rules**
- Only change text between quotes `"..."`. Keep commas, brackets `{ }` `[ ]` and quotes in place.
- After editing a `.js` file, open the website and check that the page still shows its content. If a section suddenly disappears, a comma or quote is probably missing — compare with the examples below, or use **History** on GitHub to restore the previous version.
- Publish recruitment or admission news **only** after verifying it on the official website, and always include the date and source link.

---

## 1. Publish an announcement (Home page)

File: `js/content.js` → `announcements`

Copy this block and paste it **at the top** of the list (just after `announcements: [`):

```js
    {
      category: "GATE",
      title: "GATE registration open – check official brochure",
      text: "Registration details have been published on the official GATE website. Read the information brochure before applying.",
      date: "2026-12-01",
      source: "https://the-official-website-link",
      important: true
    },
```

- `category`: GATE, PSU, BHEL, TNPSC, RRB JE, Higher Education or Academy
- `date`: year-month-day
- `important: true` gives an orange highlight
- Delete the three blocks marked `placeholder: true` once you have real announcements.
- The Home page shows the first 3 announcements.

## 2. Add a YouTube video

File: `js/content.js` → `videos`

1. Open the video on YouTube and copy its link, e.g. `https://www.youtube.com/watch?v=AbCdEf12345`.
2. The ID is the part after `v=` → `AbCdEf12345`. (For `youtu.be/AbCdEf12345` links, it's the part after the `/`.)
3. Add at the top of the list:

```js
    { id: "AbCdEf12345", title: "GATE EE – Network Theorems Explained", category: "GATE" },
```

The newest 3 videos appear on the Home and GATE pages; all videos appear on the YouTube page.

## 3. Add a new PDF publication (Study Materials)

1. Upload the cover image to `images/books/` (e.g. `gate-ee-formula.jpg`, portrait ~600×800 px).
2. Upload a **sample** PDF (a few pages only, with Academy branding and copyright notice) to `assets/samples/`.
3. In `js/content.js` → `books`, add:

```js
    {
      title: "GATE EE Formula Book",
      category: "Electrical Engineering Formula Books",
      description: "Subject-wise formulas for quick revision, with solved examples.",
      cover: "images/books/gate-ee-formula.jpg",
      sampleUrl: "assets/samples/gate-ee-sample.pdf",
      purchaseUrl: "",
      status: "Available"
    },
```

- Leave `purchaseUrl: ""` until you set up a payment provider; the site shows "Purchase link coming soon" and an **Enquire** button.
- When you have a payment page link (from a provider you choose later), paste it into `purchaseUrl` — a **Buy now** button appears. The website itself never collects card details.
- **Never upload the full paid PDF** to the repository — GitHub Pages files are public.

## 4. Add a new course

File: `courses.html`

1. Find a course block that starts with `<!-- COURSE:` and ends with `</article>`.
2. Copy the whole block and paste it right after it (in the right category section).
3. Change: the `id="..."`, title (`<h3>`), overview paragraph, the `<li>` items, and the `?course=...` text in the enquiry link (use `%20` for spaces).
4. To add the course to the contact form drop-down, open `contact.html`, find `<select id="f-course"`, and add `<option value="Course Name">Course Name</option>`.

## 5. Update course information (duration, mode, status, fees)

In `courses.html`, inside a course block:

```html
<div><dt>Duration</dt><dd>To be announced</dd></div>
<div><dt>Mode</dt><dd>To be announced</dd></div>
```
Change `To be announced` to e.g. `6 months` and `Online (live classes)`.

Status badge: change
`<span class="chip chip--sm chip--status">Contact us for current batch details</span>`
to e.g. `Now enrolling` **only when the batch is confirmed**.

Fees: if you decide to show fees, add another line in the same place:
`<div><dt>Fee</dt><dd>₹ ____</dd></div>`

## 6. Update contact details

File: `js/config.js` – email, WhatsApp number, address, YouTube, Instagram, Facebook, Telegram, LinkedIn. Updating here changes the header/footer, Contact page, WhatsApp floating button and all "Subscribe" buttons across the site.

## 7. Add a blog post or higher education guidance article

1. Open `blog/post-template.html`, copy all its content.
2. In the `blog` folder: **Add file → Create new file**, name it e.g. `blog/what-to-study-after-10th.html` (lowercase, hyphens), paste, and edit:
   - the `<title>`, `description`, `og:title`, `og:description` and URL lines in the `<head>`
   - change `noindex, nofollow` to `index, follow`
   - the heading, category, date and the article text
   - the official source links box
3. In `js/content.js` → `blogPosts`, add:

```js
    {
      title: "What to Study After 10th? – Part 1",
      category: "Higher Education",
      date: "2026-12-05",
      summary: "Streams, diploma, ITI and skill routes for Tamil Nadu students.",
      url: "blog/what-to-study-after-10th.html",
      sourceUrl: ""
    },
```
4. Add the page to `sitemap.xml`:
   `<url><loc>https://YOUR-USERNAME.github.io/blog/what-to-study-after-10th.html</loc><lastmod>2026-12-05</lastmod></url>`

**10-part series:** when an episode is published, open `higher-education.html`, find the series item (search for the title) and replace `<span class="chip chip--sm chip--status">Coming soon</span>` with a link, e.g. `<a href="blog/what-to-study-after-10th.html">Read / watch</a>`.

## 8. Replace the logo and founder photo

- **Logo:** upload your logo (PNG or SVG, transparent background, about 300×90 px) to `images/` and set `logoImage: "images/your-logo.png"` in `js/config.js`.
- **Founder:** upload the photo to `images/founder.jpg`, then in `about.html` change `images/founder-placeholder.svg` to `images/founder.jpg`, update the `alt` text, the name and the biography (search for `REPLACE`).

## 9. Change colours or fonts

Open `css/style.css` and edit the values at the top inside `:root { ... }`. For example, `--teal-600: #0e8c86;`.

## 10. Free monthly checklist (10 minutes)

- [ ] Remove outdated announcements
- [ ] Add your latest YouTube videos
- [ ] Check that official links still work
- [ ] Look at enquiries in Google Sheets and reply
- [ ] Check Google Search Console for errors
