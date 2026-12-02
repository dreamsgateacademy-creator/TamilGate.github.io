/* =====================================================================
   DREAMS GATE ACADEMY — SITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONE file to edit for contact details and links.
   Every page reads from here, so a change made once appears everywhere.

   HOW TO EDIT:
   - Replace the text between the quotes "..." only.
   - Keep the quotes, commas and brackets exactly as they are.
   - Leave a value as "" (empty quotes) to hide that item on the website.
   ===================================================================== */

window.SITE_CONFIG = {

  /* ---------- Brand ---------- */
  academyName: "Dreams Gate Academy",
  tagline: "Learn Today. Lead Tomorrow.",

  /* Path to your official logo image, e.g. "images/logo.png".
     Leave "" to show the text-based logo treatment instead. */
  logoImage: "images/logo-160.png",

  /* ---------- Contact details (REPLACE THE PLACEHOLDERS) ---------- */
  email: "dreamsgateacademy@gmail.com",            // e.g. "info@example.com"
  /* WhatsApp number: country code + number, digits only, no + or spaces.
     Example format: "91XXXXXXXXXX" (91 = India). */
  whatsappNumber: "917418851898",
  phoneDisplay: "+91 74188 51898",     // How the phone number should appear, e.g. "+91 XXXXX XXXXX"
  address: "",          // e.g. "Street, Town, District, Tamil Nadu – PIN"

  /* ---------- Social media links ---------- */
  youtubeChannelUrl: "https://www.youtube.com/@TamilGATE",   // e.g. "https://www.youtube.com/@YourChannelHandle"
  youtubeChannelName: "Dreams Gate Academy Tamil",
  /* Channel ID (starts with UC). Used to show your newest uploads automatically. */
  youtubeChannelId: "UC9AQH1GUL6mt8Csyo0_MfgA",
  instagramUrl: "https://www.instagram.com/dreamsgate_tn_gov_exams",
  facebookUrl: "https://www.facebook.com/share/p/1C8cZHoEFd",
  telegramUrl: "https://t.me/TNPSC_Circuit_Branch_GATE_AE_RRB",
  whatsappChannelUrl: "https://chat.whatsapp.com/JvdGlqZOmf03BGSid3jMjn",
  linkedinUrl: "",

  /* ---------- Google Form for enquiries ----------
     See README.md → "Connect the Google Form" for step-by-step help.
     formActionUrl looks like:
     "https://docs.google.com/forms/d/e/XXXXXXXXXXXX/formResponse"
     Each field needs the matching "entry.123456789" code from your form. */
  googleForm: {
    formActionUrl: "",
    fields: {
      name:          "",   // e.g. "entry.111111111"
      email:         "",
      mobile:        "",
      district:      "",
      qualification: "",
      course:        "",
      message:       ""
    }
  },

  /* Optional: a separate Google Form link for course registration.
     Leave "" until you have one. */
  registrationFormUrl: ""
};
