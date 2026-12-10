# AMRA Notes AI

Local-first React notes application inspired by the supplied monochrome glassmorphism design.

## Run
Use Node 22.12 or newer. Run `npm install`, then `npm run dev`. Open the URL printed by Vite. Run `npm run build` for a production build.

## Features
Dashboard, create/edit/delete notes, favorite notes, search, folder filtering, browser localStorage. Folders are labels derived from notes, not independent entities. AI, authentication and cloud storage are not implemented. Three sample notes appear on first launch. Clearing browser data removes notes. Production hosting requires SPA fallback to index.html.

## GitFlow (new empty GitHub repository)
From the extracted project directory:

```sh
git init -b main
git add .gitignore README.md
git commit -m "docs: initialize AMRA Notes AI"
git switch -c develop
git switch -c feature/initial-setup
git add package.json vite.config.js index.html src/main.jsx
git add package-lock.json # after npm install succeeds
git commit -m "chore: configure React Vite and Tailwind"
git add src/index.css src/components/GlassCard.jsx src/components/Button.jsx
git commit -m "feat: add glass design system"
git add src/NotesContext.jsx src/App.jsx src/components/NoteCard.jsx src/components/NoteEditor.jsx
git commit -m "feat: implement local notes workspace"
git switch develop
git merge --no-ff feature/initial-setup
git switch main
git merge --no-ff develop
git tag v1.0.0
```
Add your own GitHub remote and push main, develop and tags. For later features, branch from develop and open a pull request back to develop.

## Manual smoke test
Create a note, edit it, toggle its favorite, search for it, filter its folder, reload, delete it, and check empty results. Resize to mobile width. Verify a production build with `npm run build`.

Dependency installation and browser testing could not be completed in the generation environment.
