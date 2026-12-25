# Saffron & Sage

**Recipe Discovery Website | WAPE Semester Group Project**

Saffron & Sage is a full-stack recipe discovery website built with React, Vite, Express, Node.js, and MongoDB.

Users can register, log in, browse recipes, search and filter recipes, save recipes, and create, edit, and delete recipes. Recipe data is stored in MongoDB through the backend API.

## Project Team

| Student | University ID |
|---|---|
| Khalid Naji | 2233304 |
| Abd Alrahman Kayed | 2435850 |
| Mohammed Alshafee | 2439298 |

## Main Features

- User registration and login.
- Password hashing and session-based authentication.
- Recipe browsing and details.
- Search by recipe title or ingredient.
- Category filtering and sorting.
- Create new recipes.
- Edit and delete recipes.
- MongoDB persistent recipe storage.
- Server-side authentication and recipe ownership checks.
- Responsive interface for desktop and mobile.
- Saved recipes and user feedback states.

## Technology Stack

**Frontend**
- React
- Vite
- React Router
- JavaScript
- CSS
- Lucide Icons

**Backend**
- Node.js
- Express
- MongoDB
- Mongoose
- Session-based authentication

## Project Structure

```text
public/
  artwork/
  photos/

src/
  components/
  data/
  pages/
  App.jsx
  styles.css

server/
  models/
  routes/
  middleware/
  server.js

README.md
AI-USE.md
PHOTO-CREDITS.md
submission-links.txt
```

## Local Setup

### 1. Install frontend dependencies

```bash
npm install
```

### 2. Start the frontend

```bash
npm run dev
```

The frontend normally runs at:

`http://localhost:5173`

### 3. Configure the backend

Open the `server` directory and install its dependencies:

```bash
cd server
npm install
```

Configure the backend environment variables in a local `.env` file. Required settings include:

- `MONGODB_URI`
- `SESSION_SECRET`
- `CLIENT_URL`
- `NODE_ENV`

Do not upload `.env` files or secrets to GitHub.

### 4. Start the backend

```bash
npm run dev
```

The backend normally runs at:

`http://localhost:5000`

## Deployment

**Frontend (Render):**

https://wepe-xwp3.onrender.com/

**Backend (Render):**

https://saffron-sage-backend-zeym.onrender.com/

**Backend health endpoint:**

https://saffron-sage-backend-zeym.onrender.com/api/health

The frontend communicates with the deployed backend API. Production environment variables and database configuration are maintained in the deployment services.

## Testing

The application should be tested for:

- User registration and login.
- Creating a recipe.
- Editing a recipe.
- Deleting a recipe.
- Recipe persistence after refreshing the page.
- Search, filtering, and sorting.
- Backend availability and frontend-backend communication.

A successful production build can be checked using:

```bash
npm run build
```

## GitHub Collaboration

The project is maintained in the following repository:

https://github.com/Mohammad5243/wepe

Individual contributions must be described accurately and supported by the actual Git commit history. All team members should be able to explain and demonstrate their work.

## Moodle Submission

The submission ZIP should contain the project source code and required documentation.

Exclude:

- `node_modules`
- Build output such as `dist`
- `.env` files
- `.git` directory

Include the completed `submission-links.txt`, `README.md`, and `AI-USE.md`.

## AI Assistance

Significant AI assistance during development is documented in `AI-USE.md`.

## Photo Credits

Food photography sources and license information are documented in `PHOTO-CREDITS.md`.

## Development Updates

### Features and Improvements

- Improved recipe discovery and browsing experience.
- Organized recipe categories for easier navigation.
- Enhanced search and filtering functionality.
- Improved user authentication and account management.
- Added functionality for saving favorite recipes.
- Improved recipe management and user interaction.
- Updated project documentation and structure.

### Future Improvements

- Enhance responsive design for mobile devices.
- Improve application performance.
- Add additional recipe filtering options.
- Improve user experience and interface consistency.

Project documentation updated by Khaled Naji. 