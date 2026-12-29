# Matute Molua Fritz — Portfolio

Animated React + Vite portfolio. Everything on the site (text, links, images, videos, and booking hours) is controlled from one file: **`src/data/content.js`**.

## Run locally

```bash
npm install
npm run dev
```

---

## How to update your content

### 1. Change your photo
1. Drop your photo into `public/media/profile/me.jpg`.
2. Open `src/data/content.js` and change `owner.photo` to `"/media/profile/me.jpg"`.

### 2. Add a new Software Project
1. Create a folder for your screenshots, e.g. `public/media/software/myapp/`, and drop `1.jpg`, `2.jpg` inside.
2. Open `src/data/content.js`, find the `"software"` category, and add a new object inside `items`:
   ```js
   {
     id: "myapp",
     title: "My New App",
     description: "Short description of what it does.",
     cover: "/media/software/myapp/1.jpg",
     tags: ["Web App", "React"],
     liveUrl: "https://myapp.com",
     repoUrl: "https://github.com/yourname/myapp",
     gallery: ["/media/software/myapp/1.jpg", "/media/software/myapp/2.jpg"],
   }
   ```

### 3. Add a new AI Ebook
1. Drop your cover image (`mybook.jpg`) and preview PDF (`mybook.pdf`) into `public/media/ebooks/`.
2. Open `src/data/content.js`, find the `"ebooks"` category, and add a new object inside `items`:
   ```js
   {
     id: "mybook",
     title: "My Ebook Title",
     description: "What readers will learn.",
     cover: "/media/ebooks/mybook.jpg",
     pages: 70,
     price: "$15",
     buyUrl: "https://yourstore.com/mybook",
     previewPdf: "/media/ebooks/mybook.pdf",
   }
   ```

### 4. Add a new AI UGC Video (or AI Film)
1. Drop your `.mp4` video and thumbnail image into `public/media/ugc/` (or `public/media/films/`).
2. Open `src/data/content.js`, find `"ugc"` (or `"films"`), and add a new object inside `items`:
   ```js
   {
     id: "brand-ad",
     title: "Brand Launch Ad",
     brand: "Brand Name",
     thumbnail: "/media/ugc/brand-thumb.jpg",
     video: "/media/ugc/brand-ad.mp4",
     youtubeUrl: null, // or paste a YouTube link instead of a local .mp4
     duration: "0:30",
     aspect: "vertical", // use "vertical" for 9:16 or "horizontal" for 16:9
   }
   ```

### 5. Change your free booking times
1. Open `src/data/content.js` and scroll to `booking`.
2. Edit `weeklyHours` for each day of the week (use `[]` for days you are not free):
   ```js
   monday: [ ["09:00", "12:00"], ["15:00", "17:00"] ]
   ```
3. Add holidays or travel days to `busyDates` (format `"YYYY-MM-DD"`).
4. Add single taken slots to `busySlots` (e.g. `{ date: "2026-12-03", time: "10:00" }`).

---

## Deploy to Vercel or Netlify (5 simple steps)

1. Push this folder to a **GitHub** repository.
2. Go to [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com) and sign in with GitHub.
3. Click **Add New Project** (Vercel) or **Add new site -> Import an existing project** (Netlify) and pick your repository.
4. Confirm the build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
5. Click **Deploy**. Your portfolio will be live in about a minute.
