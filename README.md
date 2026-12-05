# Khmer wedding e-invitation (Senghouth & Viroza)

Vite static site · GSAP + ScrollTrigger + Lenis · Khmer/English · Fonts via @fontsource.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
```
Tip: open `/#cover` to skip the envelope while editing.

## Where to edit
- `src/data/wedding.js`  all details: countdown time, calendar time, map pin, music (YouTube ID), story photos, programme text.
- `src/i18n.js`          all text, Khmer + English.
- `src/styles.css`       look and feel (colours are CSS variables at the top; gold foil = `--foil`).
- `public/gift/khqr.png` the gift QR. Replace the file to change it.

## Photos
Put original photos in `photos-src/` (kept private: it is in `.gitignore`), then:
```bash
npm run photos
```
This makes WebP at 640/1280/2000 px in `public/photos/`, strips EXIF/GPS, and rewrites `src/data/gallery.json`.
`cover.jpg` is the cover/envelope/couple photo and is not shown in the gallery. Commit the generated `public/photos` and `gallery.json`.

## Link preview (Telegram / Messenger)
`public/og.jpg` is 1200×630. The absolute URL is filled in at build time from `VITE_SITE_URL`
(or Vercel's production URL automatically). After the first deploy, set `VITE_SITE_URL=https://your-domain` in Vercel and redeploy.
Messenger/Telegram cache previews; use Facebook's Sharing Debugger to refresh.

## Publish (private GitHub repo + Vercel)
```bash
git init && git add . && git commit -m "Wedding invitation"
gh repo create wedding-invitation --private --source=. --push     # needs GitHub CLI; or create a private repo on github.com and push
npx vercel            # sign in, accept defaults (framework: Vite), then:
npx vercel --prod     # prints the live link
```

## Notes
- Music uses a hidden YouTube player started by the seal tap. Some in-app browsers block it; an mp3 file is more reliable. Make sure you have the rights to the song.
- No RSVP form, no guest data is collected.
- Design inspired by Someth Phay · https://somethphay.me (starter-kit elements and textures used with credit).
