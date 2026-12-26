# Yash Patil — Personal Portfolio

A responsive React + Vite portfolio website with a professional navy-and-gold visual theme.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in the project folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment
```bash
npm run build
```
The production website is generated in `dist/`.

## Add your profile photo
Put your professional photo at `public/profile.jpg`. In `src/main.jsx`, find the photo placeholder conditional and replace it with:
```jsx
<img src="/profile.jpg" alt="Yash Patil" />
```

## Personal details to update before applying
Search for and replace:
- `your.email@example.com` with your professional email address.
- `https://www.linkedin.com/` with your LinkedIn profile URL.
- `https://github.com/` with your GitHub profile URL.
- Add a PDF resume as `public/Yash-Patil-Resume.pdf` and add a download link if desired.
- Confirm education metrics, internship dates, project descriptions and certification names are accurate.

## Deploy
### Render
Create a Static Site and use:
- Build command: `npm install && npm run build`
- Publish directory: `dist`

### GitHub Pages
Build the project with `npm run build` and publish the `dist` directory using a GitHub Pages workflow or a static hosting action.
