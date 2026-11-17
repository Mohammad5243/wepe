# Saffron & Sage

**Recipe Discovery Website | WAPE Semester Group Project | Milestone 1**

Saffron & Sage is a responsive recipe discovery website developed with React and Vite. Visitors can explore twelve sample recipes, search by title or ingredient, filter by meal category and sort the filtered results by cooking time, servings or name. A recipe details dialog displays ingredients and preparation steps. The application also includes a saved-recipes view maintained in React state.

## Project team

| Student | University ID |
| --- | --- |
| Khalid Naji | 2233304 |
| Abd Alrahman Kayed | 2435850 |
| Mohammed Alshafee | 2439298 |

## Milestone 1 functionality

- React single-page application with React Router routes `/`, `/login`, `/register`, and `/about`
- Reusable functional components, React hooks, props and shared navigation
- Twelve structured recipe records from `src/data/recipes.js`, initialized in component state
- Live text search and category filter applied together with sorting to the **same result set**
- Responsive layout for narrow mobile, tablet and desktop screens
- Recipe details, ingredient lists, preparation steps, saved recipes, empty-result feedback and accessible form labels
- Login and registration **placeholder forms only**, as required for Milestone 1
- Licensed real-world food photographs downloaded locally to `public/photos/`; the original SVG artwork remains as a fallback. Photo credits are documented in `PHOTO-CREDITS.md`.

There is no server, database, real account creation or authentication in Milestone 1. Those features are reserved for the later full-stack milestone.

## Tech stack

React 18, React Router 6, Vite 6, JavaScript, CSS and Lucide icons.

## Local setup

Node.js 20 or newer is recommended.

```bash
npm install
python3 scripts/install_real_photos.py
npm run verify
npm run dev
```

Vite prints a local URL, normally `http://localhost:5173`.

To check the production build:

```bash
npm run build
npm run preview
```

`npm run verify` performs a dependency-free structural check of local recipe records, assets and expected project files. It does not replace manual browser testing.

## Project structure

```text
public/artwork/        Fallback SVG recipe artwork
public/photos/         Locally downloaded JPG food photographs
src/components/       Header, RecipeCard, RecipeModal
src/data/recipes.js   Twelve locally stored recipes
src/pages/            Discover, Auth and About
src/App.jsx           Routes and shared application layout
src/styles.css        Responsive styles
scripts/verify-project.mjs
scripts/publish-to-github.sh
docs/                 Academic report and checklist
render.yaml           Optional Render static blueprint
submission-links.txt  Student details and deployment link fields
AI-USE.md             Required declaration of significant AI assistance
```

## GitHub collaboration

Create **one public GitHub repository** for the group. Each team member must use a separate GitHub account and contribute genuine, identifiable changes across the development process. The team must be able to explain its code and demonstrate the application. Add accurate contribution summaries to the final submission after completing the work; no individual contributions are claimed merely by including a student's name here.

Recommended repository name: `saffron-sage-recipe-discovery`.

## Deployment to Render

1. Upload the project files at the **repository root**, alongside `package.json` and `index.html`.
2. In Render choose **New → Static Site** and connect the GitHub repository.
3. Branch: `main`.
4. Root directory: leave blank.
5. Build command: `npm install && npm run build`.
6. Publish directory: `dist`.
7. Add a **Rewrite** from `/*` to `/index.html` for direct access to React Router pages (unless already configured via blueprint).
8. Test the homepage, `/login`, `/register`, `/about`, combined filters and sorting on both desktop and mobile.
9. Copy the actual public GitHub URL, complete commit SHA and live Render URL into `submission-links.txt`.

See `DEPLOY_GUIDE_AR.md` for Arabic step-by-step instructions.

## Moodle submission

Submit a ZIP archive of the exact source code revision in GitHub, without `node_modules`, build output, local `.env` files or a `.git` directory. Include the completed `submission-links.txt`, `README.md`, and `AI-USE.md` as required by the original assignment. The academic report in `docs/` is an additional project document.

**Submission note:** Verify the real GitHub contribution history, published Render URL, production build and browser tests before submitting. Record actual results in `submission-links.txt` rather than treating the presence of configuration files as proof of deployment.

## Photographic upgrade

The website now uses **actual food photography**, rather than illustrations, when the JPG assets are installed. In a GitHub Codespace, run `python3 scripts/install_real_photos.py` before `npm run build`; then commit the resulting `public/photos/*.jpg` assets. Source photos, photographers and license details are documented in [PHOTO-CREDITS.md](PHOTO-CREDITS.md). The original SVGs remain fallback graphics if a download is missing. Recipes are instructional sample records with measured ingredients and practical preparation steps; all times are estimates and no user review claims are made.
