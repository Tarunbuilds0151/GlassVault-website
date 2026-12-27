# GlassVault Website

Official landing page for **GlassVault** — a free, ad-free, offline-first Android local storage and file manager crafted with an iOS-inspired **Liquid Glass** aesthetic.

## Features

- **Dual Liquid Glass Themes:** Instant **Grey (Light)** and **Monochromatic (Dark)** switching persisted in `localStorage`, complete with frosted glass surfaces, specular hairline rims, and OLED black support.
- **Direct APK Downloads:** Wired directly to the hosted Google Drive APK (`glassvault.apk` · `26.2 MB` · `Android 5.0+`) with a Google Drive folder fallback link.
- **Real Android Screenshots:** Includes 6 zero-crop `720×1600` captures (`public/screenshots/`) showcased in a touch-swipeable snap-scroll carousel on mobile and a 3-column glass grid on desktop.
- **Mobile-First & Lightweight:** Built strictly with **React + Vite + Tailwind CSS v4 + `lucide-react`** — zero heavy animation or UI libraries, full `prefers-reduced-motion` support, and clean responsive typography.

## Project Structure

```text
├── public/
│   └── screenshots/          # Real Android screenshots (720×1600)
├── src/
│   ├── components/
│   │   ├── GlassMark.tsx     # Inline SVG glass mark & Android phone bezel
│   │   └── ScreenshotShowcase.tsx  # Mobile snap-carousel & desktop gallery
│   ├── config/
│   │   └── app.ts            # APK download metadata, links & screenshot manifest
│   ├── App.tsx               # Navbar, Hero, Bento features, About & Footer
│   ├── index.css             # Dual theme tokens, Liquid Glass styles & snap helpers
│   └── main.tsx              # React entry point
├── index.html                # Metadata & flash-free theme bootstrap
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npx tsc --noEmit && npm run build
```

## Updating the APK or Screenshots

Update the file ID, size, modified date, and screenshot entries in [`src/config/app.ts`](src/config/app.ts), and place updated images inside `public/screenshots/`.

## Links

- **GlassVault App Repository:** [github.com/Tarunbuilds0151/GlassVault](https://github.com/Tarunbuilds0151/GlassVault)
- **Developer:** [Tarun Kumar (@Tarunbuilds0151)](https://github.com/Tarunbuilds0151)
- **APK & Screenshots Folder:** [Google Drive](https://drive.google.com/drive/folders/1RIlkFXeaIb44F_KwDgOjlUsPefJl9ghj)