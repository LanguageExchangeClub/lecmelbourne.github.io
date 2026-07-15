# Putting the LEC site on GitHub Pages

One-time, ~15 minutes, all in the browser. Do everything signed in as the **club account** (languageexchangeunimelb@gmail.com).

## 1. Create the GitHub account

1. Go to [github.com/signup](https://github.com/signup) → sign up with the club email. Username: `lecmelbourne` (if taken, something close — the username becomes the web address).
2. Verify the email.

## 2. Create the repository

1. Click **+** (top right) → **New repository**.
2. Repository name: exactly **`lecmelbourne.github.io`** (your username + `.github.io` — this exact name is what makes it a website).
3. Public. Tick **Add a README file**. → **Create repository**.

## 3. Upload the site

1. In the repository: **Add file → Upload files**.
2. Drag in the five files from this `site/` folder: `index.html`, `card.html`, `verify.html`, `style.css`, `config.js`.
3. **Commit changes** (green button).
4. Wait ~1 minute, then open **https://lecmelbourne.github.io** — the claim page should be live.

(If the username ended up different, the address is `https://<username>.github.io`.)

## 4. Point the backend check

`config.js` contains the Apps Script `/exec` URL the pages talk to. It's already set to the club's production deployment — you only ever touch it if that deployment is recreated (which, per the rules, it shouldn't be).

## 5. Test the loop

1. Open the site → claim with your details → card at `…github.io/card.html?t=…` with the live countdown.
2. Scan the QR with another phone → `…github.io/verify.html` → green ✓.
3. Try it **inside Instagram's browser** — this version works there (that was half the point).

## Updating the site later

Rarely needed (the pages are just the shell; all logic lives in Apps Script). When it happens: open the repo → click the file → ✏️ edit or re-upload → Commit. Live a minute later. Every change is versioned — the repo doubles as the club's archive, so the whole `lec-membership` folder (Code.gs, guides, handover) is worth uploading alongside the site files too.

## The new one-true-link

Once tested, **https://lecmelbourne.github.io** is the only link members ever see — bio, posters, QR stickers. The Apps Script `/exec` URL becomes internal plumbing that never leaves the committee.
