# Qadeem Arif: Portfolio

A static, single-page portfolio built with HTML, CSS and vanilla JavaScript. No build step, no dependencies to install.

```
index.html      page content (all text lives here)
style.css       design tokens (colours, fonts) and layout
script.js       contact details (CONFIG at the top) and interactions
assets/         CV, profile photo, favicon, social preview image
```

Fonts (Hanken Grotesk and Newsreader) load from Google Fonts. Offline, the page falls back to system fonts and still works. Icons are inlined, so there is no icon library to load.

## 1. Open it locally

Double-click `index.html`. That is all.

Optional: to preview exactly as a host would serve it, run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

## 2. Replace the profile photograph

1. Save a square-ish photo as `assets/profile.jpg` (at least 600 x 600 px, under 200 KB is ideal).
2. Refresh the page. The placeholder is shown only when `profile.jpg` is missing.

If you prefer another file name or format (for example `.webp`), change the `src` of the `<img>` inside `<div class="portrait">` in `index.html`.

## 3. Update CV and contact links

Open `script.js` and edit `CONFIG` at the top:

```js
const CONFIG = {
  email:    "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-username",
  github:   "https://github.com/your-username",
  cv:       "assets/Qadeem-Arif-CV.pdf",
};
```

Every email, LinkedIn, GitHub and CV link on the page (navigation, hero, contact, footer) updates from these four values.

To update your CV, replace `assets/Qadeem-Arif-CV.pdf` with the new file, keeping the same name.

Also update these in `index.html` once you know your live address:

- `<link rel="canonical">`, `og:url` and `og:image` in the `<head>` (replace `https://your-domain.example/`).
- Social preview image: `assets/og-image.png` (1200 x 630 px). Swap in your own if you like.

Editing page text: all copy is plain HTML in `index.html`. Colours and fonts are the variables at the top of `style.css`.

## 4. Deploy on GitHub Pages

1. Create a GitHub repository and upload the contents of this folder so that `index.html` is at the root.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`. Naming the repository `<your-username>.github.io` serves it at `https://<your-username>.github.io/`.

## 5. Deploy on Netlify

Drag and drop (quickest):

1. Sign in at https://app.netlify.com and open **Sites**.
2. Drag this whole folder onto the "Deploy manually" area.

From Git:

1. Push the folder to GitHub, GitLab or Bitbucket.
2. In Netlify choose **Add new site > Import an existing project** and pick the repository.
3. Leave the build command empty and set the publish directory to `.` (the root), then deploy.

Vercel works the same way: import the repository, choose **Other** as the framework preset, and leave the build settings empty.

## Notes

- The project visuals are abstract illustrations, not screenshots of client systems. They are SVG inside `index.html` if you want to change them.
- Dark and light themes follow the visitor's system setting on first visit, then remember their choice.
- Icons are from Lucide (ISC licence).
