/* =====================================================================
   DREAMS GATE ACADEMY — UPDATABLE CONTENT
   ---------------------------------------------------------------------
   Announcements, YouTube videos, study-material books and blog posts
   are listed here. Add a new item by copying an existing { ... } block,
   pasting it at the TOP of the list, and changing the text.

   RULES TO KEEP THE WEBSITE TRUSTWORTHY
   - Only publish announcements you have verified from an OFFICIAL source.
   - Always fill in "source" (official link) and "date" (YYYY-MM-DD).
   - Items with  placeholder: true  show a "sample" label. Delete them
     once you add real items.
   ===================================================================== */

window.SITE_CONTENT = {

  /* ---------------- ANNOUNCEMENTS (Home page) ----------------
     category options: "GATE", "PSU", "BHEL", "TNPSC", "RRB JE",
                       "Higher Education", "Academy"
     important: true  → shows an orange highlight                    */
  announcements: [
    {
      placeholder: true,
      category: "Academy",
      title: "Announcements will appear here",
      text: "Verified updates on GATE, PSU and BHEL recruitment, TNPSC technical examinations, RRB JE and higher-education admissions will be posted here with a link to the official source.",
      date: "",
      source: "",
      important: false
    },
    {
      placeholder: true,
      category: "GATE",
      title: "Sample: GATE examination update",
      text: "Replace this with a verified update from the official GATE website of the organising institute.",
      date: "",
      source: "",
      important: false
    },
    {
      placeholder: true,
      category: "Higher Education",
      title: "Sample: admission update",
      text: "Replace this with a verified notice from an official admission portal (for example TNEA, TNMSC or DOTE).",
      date: "",
      source: "",
      important: false
    }
  ],

  /* ---------------- YOUTUBE ----------------
     Just COPY THE LINK from YouTube (Share → Copy link) and paste it
     between the quotes. Any YouTube link format works:
       https://www.youtube.com/watch?v=XXXXXXXXXXX
       https://youtu.be/XXXXXXXXXXX
       https://www.youtube.com/shorts/XXXXXXXXXXX
       https://www.youtube.com/playlist?list=PLXXXXXXXXXXXXXXXX
     The newest videos from the channel already appear automatically
     (see youtubeChannelId in config.js). Use these lists to FEATURE
     particular videos, playlists and Shorts.

     category options: "GATE", "Electrical Engineering", "GATE EE, EC & IN",
                       "Exam Updates", "Career Guidance",
                       "Higher Education", "Technical Education"      */

  /* Featured videos (newest first). Home and GATE pages show the first 3. */
  videos: [
    // { url: "https://youtu.be/XXXXXXXXXXX", title: "Video title", category: "GATE" },
  ],

  /* Playlists, e.g. "GATE EE Full Course", "Higher Education Series" */
  playlists: [
    // { url: "https://www.youtube.com/playlist?list=PLXXXXXXXXXXXX", title: "Playlist title", description: "One line about it" },
  ],

  /* Shorts */
  shorts: [
    // { url: "https://www.youtube.com/shorts/XXXXXXXXXXX", title: "Short title" },
  ],

  /* ---------------- STUDY MATERIALS / DIGITAL BOOKS ----------------
     cover:       path to cover image, e.g. "images/books/gate-ee-formula.jpg" ("" = generated cover)
     sampleUrl:   link to a free sample PDF, e.g. "assets/samples/gate-ee-sample.pdf"
     purchaseUrl: link to your future payment page ("" = shows "Coming soon")
     status:      "Coming soon", "In preparation" or "Available"          */
  books: [
    {
      placeholder: true,
      title: "GATE EE Formula Book",
      category: "Electrical Engineering Formula Books",
      description: "Planned Academy publication: subject-wise formula revision for GATE Electrical Engineering.",
      cover: "",
      sampleUrl: "",
      purchaseUrl: "",
      status: "In preparation"
    },
    {
      placeholder: true,
      title: "BHEL Electrical Engineering — Subject-wise MCQs",
      category: "BHEL Electrical Engineering Preparation",
      description: "Planned Academy publication: subject-wise multiple-choice questions with detailed solutions.",
      cover: "",
      sampleUrl: "",
      purchaseUrl: "",
      status: "In preparation"
    },
    {
      placeholder: true,
      title: "GATE IN Question Bank with Solutions",
      category: "GATE IN Study Materials",
      description: "Planned Academy publication: topic-wise practice questions for GATE Instrumentation Engineering.",
      cover: "",
      sampleUrl: "",
      purchaseUrl: "",
      status: "In preparation"
    }
  ],

  /* ---------------- BLOG POSTS ----------------
     url:      the article file inside the blog folder, e.g. "blog/my-article.html"
     category: "GATE Updates", "BHEL and PSU Recruitment", "Technical Education",
               "Higher Education", "Career Guidance",
               "Electrical Engineering Concepts", "Student Success and Learning Resources"
     sourceUrl: official source link (required for any news or notification)   */
  blogPosts: [
    {
      title: "How to Verify a Recruitment or Admission Notification",
      category: "Career Guidance",
      date: "2026-11-30",
      summary: "A simple checklist to confirm that a job or admission notice is genuine before you apply or pay any fee.",
      url: "blog/verify-official-notifications.html",
      sourceUrl: ""
    },
    {
      title: "Choosing a College: Questions to Ask Before You Decide",
      category: "Higher Education",
      date: "2026-11-30",
      summary: "Approvals, accreditation, fees, faculty and placement records — what to check, and where to check it officially.",
      url: "blog/choosing-a-college.html",
      sourceUrl: ""
    }
  ]
};
