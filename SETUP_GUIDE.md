# 📁 FOLDER STRUCTURE & SETUP GUIDE

## Your Project Should Look Like This:

```
justice-advocacy-website/
│
├── 📂 app/                          ← MAIN APP FOLDER
│   ├── page.jsx                     ← Website content (EDIT THIS!)
│   ├── layout.tsx                   ← Page structure
│   └── globals.css                  ← Styles
│
├── 📂 public/                       ← Images and static files go here
│
├── 📄 package.json                  ← Dependencies list
├── 📄 tailwind.config.js            ← Design colors & theme
├── 📄 postcss.config.js             ← CSS processor
├── 📄 next.config.js                ← Next.js settings
├── 📄 tsconfig.json                 ← TypeScript settings
├── 📄 .gitignore                    ← Git settings
├── 📄 README.md                     ← Documentation
│
└── 📂 node_modules/                 ← Auto-created by npm install
    └── (all dependencies here)
```

## Setup Steps (VERY SIMPLE!)

### Step 1: Extract Files
- Download all files from the output folder
- Create a folder called `justice-advocacy-website`
- Put the files inside in the EXACT structure shown above

### Step 2: Organize Files Correctly

**Files that go in `app/` folder:**
- ✅ `page.jsx`
- ✅ `layout.tsx`
- ✅ `globals.css`

**Files that go in ROOT folder (not in app/):**
- ✅ `package.json`
- ✅ `tailwind.config.js`
- ✅ `postcss.config.js`
- ✅ `next.config.js`
- ✅ `tsconfig.json`
- ✅ `.gitignore`
- ✅ `README.md`

### Step 3: Install & Run

Open terminal/command prompt in your project folder:

```bash
# Install all packages (one time only)
npm install

# Start the website
npm run dev
```

### Step 4: View Your Website

Open browser and go to:
```
http://localhost:3000
```

You should see your professional advocacy website! 🎉

## Common Issues & Solutions

**"Can't find pages or app directory"**
→ Make sure `app/` folder exists with the 3 files inside

**"Module not found"**
→ Run `npm install` again

**"Port 3000 in use"**
→ Use different port: `npm run dev -- -p 3001`

**"Tailwind styles not working"**
→ Make sure `globals.css` is in `app/` folder

## File Purposes

| File | Purpose |
|------|---------|
| `app/page.jsx` | Main website (your content here) |
| `app/layout.tsx` | Page wrapper & metadata |
| `app/globals.css` | Global styles |
| `tailwind.config.js` | Color palette & design system |
| `package.json` | Lists all dependencies |
| `next.config.js` | Next.js settings |

## To Customize

1. **Change text** → Edit `app/page.jsx`
2. **Change colors** → Edit `tailwind.config.js`
3. **Add images** → Put in `public/` folder, then use in `page.jsx`

## To Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Follow the prompts and your site goes live! 🚀

---

That's it! You now have a professional advocacy website ready to go.
