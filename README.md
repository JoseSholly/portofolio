# Pace Pills portfolio

A fast, static portfolio page for Pace Pills. It has no build step, no framework and no video embeds.

## Structure

```
index.html            # the whole site (HTML + inline CSS)
assets/logo.svg       # Pace Pills logo (also used as the favicon)
assets/covers/*.svg   # 9:16 cover thumbnails (placeholders)
```

## Before going live

- Replace `assets/logo.svg` and `assets/covers/cover-0*.svg` with the real logo and 9:16 cover art (PNG/JPG/WebP all work; update the `src` paths in `index.html` if the file names change).
- In the Contact section of `index.html`, fill in the items marked `TODO`: WhatsApp number, email address, Facebook page URL and X handle.

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import this repository.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Click **Deploy**. Every push to `main` redeploys automatically.

To preview locally, open `index.html` in a browser.
