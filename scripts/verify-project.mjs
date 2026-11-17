import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { recipeData, categories } from '../src/data/recipes.js';

const requiredFiles = [
  'index.html','package.json','vite.config.js','render.yaml',
  'src/main.jsx','src/App.jsx','src/pages/Discover.jsx',
  'src/pages/Auth.jsx','src/pages/About.jsx','src/styles.css',
  'public/artwork/hero.svg','public/artwork/auth.svg',
  'README.md','AI-USE.md','submission-links.txt'
];
const errors = [];
for (const file of requiredFiles) {
  if (!existsSync(join(process.cwd(), file))) errors.push(`Missing file: ${file}`);
}
if (recipeData.length < 10) errors.push(`Only ${recipeData.length} recipes found; at least 10 required`);
const seen = new Set();
for (const recipe of recipeData) {
  if (seen.has(recipe.id)) errors.push(`Duplicate recipe ID: ${recipe.id}`);
  seen.add(recipe.id);
  for (const field of ['id','title','description','category','cuisine']) {
    if (!recipe[field] || typeof recipe[field] !== 'string') errors.push(`Invalid ${field} in ${recipe.id}`);
  }
  if (!categories.includes(recipe.category)) errors.push(`Unknown category: ${recipe.category}`);
  if (!Number.isFinite(recipe.time) || recipe.time <= 0) errors.push(`Invalid cooking time: ${recipe.id}`);
  if (!Number.isInteger(recipe.servings) || recipe.servings < 1) errors.push(`Invalid servings: ${recipe.id}`);
  if (!Array.isArray(recipe.ingredients) || recipe.ingredients.length < 1) errors.push(`Missing ingredients in ${recipe.id}`);
  if (!Array.isArray(recipe.steps) || recipe.steps.length < 1) errors.push(`Missing steps in ${recipe.id}`);
  if (!existsSync(join(process.cwd(), 'public/artwork', recipe.id + '.svg'))) errors.push(`Missing fallback artwork: ${recipe.id}`);
  if (recipe.image !== `/photos/${recipe.id}.jpg`) errors.push(`Invalid food photo path: ${recipe.id}`);
}
const app = readFileSync('src/App.jsx', 'utf8');
for (const route of ['/', '/login', '/register', '/about']) {
  if (!app.includes(`path="${route}"`)) errors.push(`Missing route: ${route}`);
}
const discover = readFileSync('src/pages/Discover.jsx', 'utf8');
if (!discover.includes('.filter(') || !discover.includes('.sort(')) errors.push('Combined search and sorting logic could not be found');
const about = readFileSync('src/pages/About.jsx', 'utf8');
for (const id of ['2233304', '2435850', '2439298']) {
  if (!about.includes(id)) errors.push(`Team ID missing from About page: ${id}`);
}
if (errors.length) {
  console.error('PROJECT CHECK FAILED');
  errors.forEach(error => console.error(' - ' + error));
  process.exitCode = 1;
} else {
  const installed=recipeData.filter(r=>existsSync(join(process.cwd(),'public/photos',r.id+'.jpg'))).length;
  console.log(`PROJECT CHECK PASSED - ${recipeData.length} real-world recipes, ${installed}/12 JPG food photographs downloaded; fallback artwork available.`);
  console.log('Run npm install && npm run build, then test browser interactions and responsive layout before submission.');
}
