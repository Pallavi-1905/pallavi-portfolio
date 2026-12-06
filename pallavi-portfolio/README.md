# Pallavi Portfolio Website

A responsive dark portfolio built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## 1. Install the tools

Install:
- Node.js LTS: https://nodejs.org/
- Visual Studio Code: https://code.visualstudio.com/

After installing Node.js, open Command Prompt or the VS Code terminal and check:

```bash
node -v
npm -v
```

## 2. Open the project

1. Extract `pallavi-portfolio.zip`.
2. Open VS Code.
3. Select **File → Open Folder** and choose the extracted `pallavi-portfolio` folder.
4. Open **Terminal → New Terminal**.

## 3. Install dependencies

Run this inside the project folder:

```bash
npm install
```

## 4. Start the website

```bash
npm run dev
```

Open the local address printed in the terminal (usually http://localhost:5173).

To stop the server, press `Ctrl + C` in the terminal.

## 5. Personalize before publishing

Open `src/data.js`. Update:
- `profile.email` with your real professional email.
- `profile.summary` and `profile.headline` if you want different wording.
- Skills and project descriptions to match what you can confidently explain.
- CGPA or education details if they change.

### Add your resume PDF

The resume button expects a file named exactly `resume.pdf`.

1. Export your latest resume as a PDF.
2. Copy it into the project's `public` folder.
3. The final path should be `public/resume.pdf`.
4. Keep the filename exactly `resume.pdf`.

The ZIP does not contain a made-up resume. Add your own current PDF.

## 6. Build and test for publishing

```bash
npm run build
```

If the command succeeds, the production website is created in the `dist` folder.

## 7. Publish free with Vercel

1. Create a GitHub repository and upload the project files.
2. Sign in at https://vercel.com/ using GitHub.
3. Choose **Add New → Project** and import your portfolio repository.
4. Vercel normally detects Vite automatically.
5. Use `npm run build` as the build command and `dist` as the output directory.
6. Click **Deploy**.

After deployment, Vercel provides a public website URL you can add to your resume and LinkedIn.

## Folder structure

```text
pallavi-portfolio/
├── public/
│   └── (put your resume.pdf here)
├── src/
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Notes

- No profile photo is used; the homepage displays a simple initial avatar.
- GitHub and LinkedIn URLs are prefilled from the supplied profile links.
- The project descriptions are concise summaries. Verify each description and technology list against your actual repository before sharing the portfolio with recruiters.
