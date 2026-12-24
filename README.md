# Tutova website

**Teach more. Manage less.** Marketing website for Tutova, a tuition management app for tutors. People who want the app apply for the early release on this site; the app itself is downloaded (app or APK) once it is live.

The site is plain HTML, CSS and JavaScript. There is nothing to build or install. Every push to the `main` branch is checked and published automatically by GitHub Actions to GitHub Pages.

## Quick start for the repository soumyajit69/Tutova-Ai
1. Install Git if needed, and set your name and email once:
   ```
   git config --global user.name  "Your Name"
   git config --global user.email "you@example.com"
   ```
2. In this folder run:
   ```
   bash scripts/first-push.sh https://github.com/soumyajit69/Tutova-Ai.git
   ```
   The repository already has a starter README. The script merges it and keeps this project's files. Git asks you to sign in to GitHub the first time.
3. On GitHub open **Settings > Pages > Build and deployment** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. When "Deploy website" turns green, your site is live at
   `https://soumyajit69.github.io/Tutova-Ai/`.

No terminal? Install GitHub Desktop, choose **File > Add local repository** for this folder, then **Publish repository** and tick the existing repository. Then do step 3.

## Upload through the GitHub website (no Git needed)
1. Unzip `tutova-github-upload.zip`. GitHub's website does not unzip files for you, so upload the **unzipped contents**.
2. Open your repository on github.com, click **Add file > Upload files**, and drag in everything from inside the unzipped folder (the `index.html` file, the `assets` folder and so on). Wait until every file is listed, then click **Commit changes**.
3. The deploy workflow lives in a hidden folder called `.github`. Some computers hide it when you drag. After uploading, check that the repository shows a `.github` folder. If it is missing:
   - Click **Add file > Create new file**.
   - In the name box type `.github/workflows/pages.yml` (typing the slashes creates the folders).
   - Open the separate file `github-pages-workflow.yml`, copy all of it, paste it in, and click **Commit changes**.
4. Go to **Settings > Pages > Build and deployment > Source: GitHub Actions**, then open the **Actions** tab and wait for the green tick.

On a Mac, press Cmd + Shift + . in the folder to show hidden files. On Windows, tick **Hidden items** in the View menu.

## What is in the folder
```
index.html          home page
privacy.html        privacy policy (template, see "Before you go live")
terms.html          terms of use (template)
404.html            page shown for unknown addresses
site.config.js      the ONE file to edit for name, contact details and links
assets/css/site.css all styling
assets/js/site.js   all behaviour (animations, theme switch, contact form, gallery)
assets/img/         app screenshots, social-share image, icons
scripts/            helper scripts
.github/workflows/  the automatic deployment
```

## Put it online (one time, about 10 minutes)
1. Create a free account on github.com if you do not have one.
2. Click **New repository**. Name it, for example, `tutova-website`. Keep it **empty** (no README, no licence).
3. On your computer, open a terminal in this folder and run:
   ```
   bash scripts/first-push.sh https://github.com/YOUR-NAME/tutova-website.git
   ```
   Git will ask you to sign in the first time.
4. On GitHub open the repository, then **Settings > Pages > Build and deployment > Source: GitHub Actions**.
5. Open the **Actions** tab. After about a minute the "Deploy website" run turns green. Your site is live at
   `https://YOUR-NAME.github.io/tutova-website/`.

## Updating the website afterwards
Edit any file, then run:
```
bash scripts/update.sh "what you changed"
```
That saves the change to GitHub and the live site updates by itself within about a minute. (You can also edit files directly on github.com; every save redeploys.)

Common edits:
- **Name, WhatsApp number, email, social links:** `site.config.js`
- **Text and sections:** `index.html`
- **Colours and layout:** `assets/css/site.css`
- **Screenshots:** replace the files in `assets/img/` with the same names

## Preview on your computer
```
python3 -m http.server 8000
```
Then open http://localhost:8000. (Opening index.html by double-click also works for most things.)

## Your own domain (optional)
1. Buy a domain.
2. In the repository **Settings > Pages > Custom domain**, enter it, and follow the DNS instructions GitHub shows.
3. Tick **Enforce HTTPS**.

## What the automatic deployment does
- Stops the deploy if any page points to a file that does not exist (`scripts/check-links.py`).
- Fills in your real website address for the social-share preview and the canonical link.
- Creates `robots.txt` and `sitemap.xml` for search engines.
- Publishes only the website files (not scripts or this README).

## Before you go live
- Add your WhatsApp number and email in `site.config.js`. Until then the contact buttons stay switched off.
- The Pro plan shows ₹299 / month + GST and is labelled "Coming soon". To change the price, edit the `pc` line in the Pricing section of `index.html`. Charge GST only if you are GST-registered, and check the rate with your accountant.
- `privacy.html` and `terms.html` are plain-language templates, not legal advice. Add your legal name, address and governing law, and have them reviewed.
- Confirm that the name "Tutova" is available as a trademark and as a domain.
- The website no longer links to any web app. The **Apply for early release** button appears in exactly two places (the top section and the closing banner) and goes to the registration form (`#early`). When the app or APK is ready, change those buttons to a download link (search `data-early` in `index.html`).
- The AI assistant is marked "Coming soon" on the website and inside the web app. It needs a small backend before it can run on your own website. Remove the "Coming soon" labels once it is live.

## Early release applications: where they arrive
The form on the site works without any server:
- **Apply on WhatsApp** opens a chat with your number (`whatsapp` in `site.config.js`) with the applicant's details already typed. They tap Send.
- **Apply by email** opens their email app addressed to you (`email` in `site.config.js`).

Applications therefore reach you as ordinary WhatsApp messages and emails. They are not collected into a list automatically.

### Optional: collect applications in a list
If you want every application stored in one place, create a form on a service that accepts a JSON POST (for example Formspree; check their current plans and terms), copy the address it gives you, and paste it into `formEndpoint` in `site.config.js`. The site then shows a single **Submit application** button and sends the details there instead.
