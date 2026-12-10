# Yebo Apply — first shell

Static preview of the Yebo Apply site: landing page, sign-up and sign-in.
Published on GitHub Pages as a preview: https://luvuyo-cyber25.github.io/yebo-apply/

Every page is `noindex` and every page says it is in maintenance. Nothing on
the site creates an account, takes a payment or sends an application, because
there is no backend at all.

Published build note: the fonts come from the Google Fonts CDN (see
`assets/fonts.css`) instead of the local woff2 files, so the repository stays
text only. Same three families, same look.

## Files

```
index.html      landing page
signup.html     create account screen
signin.html     sign in screen
assets/style.css
assets/app.js   form validation + "not open yet" states, no backend
assets/fonts.css   Space Grotesk, Inter, Instrument Serif, loaded from Google Fonts
screenshots/    desktop, tablet and phone renders (kept in the local project, not published)
```

Open `index.html` in a browser. Everything is relative, so the folder can be
zipped, opened from a phone, or dropped on any static host later.

## What it does

- Landing page: name, one-line pitch, what it does (CV, cover letter,
  applications), the rules screen as a labelled preview, the R200 price,
  where the build is up to, questions, and sign-in / sign-up paths in the
  header, hero, closing block and a phone-only bottom bar.
- Sign-up and sign-in: real fields, real validation (email, SA mobile number,
  8-character password, consent box), show/hide password, loading state.
- Every screen says it is in maintenance and nothing is open. The forms do not
  save anything; on submit they say so in plain words.

## What it deliberately does not do

- No auth provider, no database, no email sending, no payments.
- No claim anywhere that the service already works. The rules panel is marked
  "Preview", the price is marked "Launch price", the FAQ answers "Is Yebo Apply
  live?" with "Not yet".
- `noindex` on every page, so search engines stay out while it is a shell.

## What a real sign-in needs

1. **A database.** Accounts table: email (unique), name, WhatsApp number,
   password hash, created date. Passwords hashed with bcrypt or argon2, never
   stored or logged as typed.
2. **Email verification.** A sending domain (Resend, Postmark, Amazon SES) with
   SPF and DKIM. Gmail SMTP will not survive real volume. Verify the address
   before the account can send anything on someone's behalf.
3. **Sessions.** Server-side session or signed token in an httpOnly, Secure,
   SameSite cookie. Logout invalidates it. Session expiry, plus "keep me signed
   in" as a longer-lived refresh token.
4. **Abuse protection.** Rate limits and lockout on sign-in and password reset,
   generic "email or password is wrong" errors so the form cannot be used to
   test whether an address has an account.
5. **Password reset.** Single-use token, 30-minute expiry, invalidated on use.
6. **Phone verification, if we message people on WhatsApp.** That needs a
   WhatsApp Business account, an approved message template and per-message
   pricing. Opt-in has to be recorded.
7. **Hosting and a domain.** Cloudflare Pages, Netlify or Vercel free tier for
   the static site now; a .co.za domain is roughly R100–150 a year. HTTPS comes
   with any of them.
8. **POPIA basics.** He would be holding other people's CVs, phone numbers and
   possibly ID numbers, which is personal information under POPIA. That needs a
   privacy policy saying what is collected, why, where it is stored, and how
   someone gets their data deleted, plus a real way to delete an account.
9. **The job-site logins.** PNet and LinkedIn accounts belong to each person.
   The app cannot quietly sign in as them: LinkedIn bans automation, so the
   flow has to hand control back to the person at that step rather than blast
   applications from a server.

## Content decisions worth checking with him

- **R200, everything included.** His own number from the WhatsApp thread today
  ("R200", "all of the services I'll offer"). It sits on the page as "Launch
  price" with "nothing is charged until accounts open".
- **Example rules** in the preview panel: "Entry-level IT, cyber, cloud",
  "Gauteng or remote", "Up to 5 a day", "Ask me first". These are examples of
  the rule types, not settings he has chosen.
- **No contact details** on the page. His number and email are real and public
  once the site is shared, so a contact line and a privacy page are his call.
- **"Built in Johannesburg"** in the footer, nothing about Soweto.

## Rendering

Screenshots in `screenshots/` were taken with headless Chrome at 1440×900
(desktop), 768×1024 (tablet) and 390×844 at 2× (phone), including the phone
error state and the post-submit states.
