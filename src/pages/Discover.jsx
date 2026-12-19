
import React, { useEffect, useMemo, useState } from 'react';
import { recipeData, categories } from '../data/recipes.js';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  ArrowDown,
  RotateCcw,
  Heart,
  Leaf,
  ChefHat
} from 'lucide-react';
import RecipeCard from '../components/RecipeCard.jsx';
import RecipeModal from '../components/RecipeModal.jsx';

export default function Discover({ saved, savedOnly, onSave, onResetSaved, user }) {
  const [recipes, setRecipes] = useState(recipeData);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All recipes');
  const [sort, setSort] = useState('featured');
  const [activeRecipe, setActiveRecipe] = useState(null);
const [editingRecipe, setEditingRecipe] = useState(null);
const [newRecipe, setNewRecipe] = useState({
  title: '',
  description: '',
  category: '',
  cookingTime: '',
  servings: '',
  ingredients: '',
  instructions: ''
});
const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetch('https://saffron-sage-backend-zeym.onrender.com/api/recipes')
      .then(response => {
        if (!response.ok) throw new Error('Failed to load recipes');
        return response.json();
      })
      .then(data => {
        const serverRecipes = (data.recipes || []).map(recipe => ({
          ...recipe,
          id: recipe._id,
          time: recipe.cookingTime,
          steps: recipe.instructions || [],
          cuisine: 'Community',
          level: 'Easy',
          color: 'garden',
          image: recipe.image || '/artwork/hero.svg',
          fallbackImage: '/artwork/hero.svg'
        }));

        setRecipes(serverRecipes);
      })
      .catch(error => {
        console.error('Recipes error:', error);
      });
  }, []);

  const results = useMemo(() => {
    const term = search.trim().toLowerCase();

    const filtered = recipes.filter(recipe =>
      (category === 'All recipes' || recipe.category === category) &&
      (!savedOnly || saved.includes(recipe.id)) &&
      (!term || [
        recipe.title,
        recipe.description,
        recipe.category,
        recipe.cuisine,
        ...recipe.ingredients
      ].join(' ').toLowerCase().includes(term))
    );

    return filtered.sort((a, b) =>
      sort === 'quickest' ? a.time - b.time :
      sort === 'servings' ? b.servings - a.servings :
      sort === 'az' ? a.title.localeCompare(b.title) :
      sort === 'slowest' ? b.time - a.time :
      recipes.indexOf(a) - recipes.indexOf(b)
    );
  }, [recipes, search, category, sort, savedOnly, saved]);
const handleAddRecipe = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch('https://saffron-sage-backend-zeym.onrender.com/api/recipes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        title: newRecipe.title,
        description: newRecipe.description,
        category: newRecipe.category,
        cookingTime: Number(newRecipe.cookingTime),
        servings: Number(newRecipe.servings),
        ingredients: newRecipe.ingredients.split('\n').filter(item => item.trim()),
        instructions: newRecipe.instructions.split('\n').filter(item => item.trim())
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Failed to add recipe');
      return;
    }

    const recipesResponse = await fetch('https://saffron-sage-backend-zeym.onrender.com/api/recipes');
    const recipesData = await recipesResponse.json();

    setRecipes(recipesData.recipes.map(recipe => ({
      ...recipe,
      id: recipe._id,
      time: recipe.cookingTime,
      steps: recipe.instructions || [],
      cuisine: 'Community',
      level: 'Easy',
      color: 'garden',
      image: recipe.image || '/artwork/hero.svg',
      fallbackImage: '/artwork/hero.svg'
    })));

    setShowAddForm(false);
    alert('Recipe added successfully!');
  } catch (error) {
    alert('Could not connect to the server');
  }
};
const handleDeleteRecipe = async (id) => {
  if (!window.confirm('Are you sure you want to delete this recipe?')) return;

  try {
    const response = await fetch(
      `https://saffron-sage-backend-zeym.onrender.com/api/recipes/${id}`,
      {
        method: 'DELETE',
        credentials: 'include'
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Failed to delete recipe');
      return;
    }

    setRecipes(prev => prev.filter(recipe => recipe.id !== id));
    alert('Recipe deleted successfully!');
  } catch (error) {
    alert('Could not connect to the server');
  }
};
const handleEditRecipe = (recipe) => {
  setEditingRecipe(recipe);
};

  const clear = () => {
    setSearch('');
    setCategory('All recipes');
    setSort('featured');
    onResetSaved();
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="micro-line">
              <span className="micro-dot" />
              THE JOY OF EVERYDAY COOKING
            </div>

            <h1>Good food.<br /><em>Simply made.</em></h1>

            <p>
              Find something wonderful to cook today. Familiar ingredients,
              fresh ideas and recipes worth coming back to.
            </p>

            <a className="hero-cta" href="#collection">
              Explore recipes <ArrowRight size={18} />
            </a>

            <div className="hero-foot">
              <span className="hero-foot-icon"><Leaf size={18} /></span>
              <span>
                Made for real kitchens<br />
                <strong>and everyday moments</strong>
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-art-circle">
              <img
                src="/photos/r01.jpg"
                onError={e => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/artwork/hero.svg';
                }}
                alt="Real photograph of a plated pasta dish"
              />
            </div>

            <div className="hero-stamp">
              A LITTLE<br />
              <strong>LOVE</strong><br />
              IN EVERY BITE <span>✦</span>
            </div>

            <div className="hero-side-note">
              FROM OUR KITCHEN TO YOURS
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="collection">
        <div className="container">
          <div className="section-intro">
            <div>
              <div className="section-kicker">
                THE RECIPE COLLECTION <span className="kicker-line" />
              </div>

              <h2>What sounds <em>good today?</em></h2>

              <p>
                Seasonal inspiration and comforting favorites for any kind of day.
              </p>
            </div>

            <div className="section-aside">
              <span>01 / CURATED RECIPES</span>
              <ArrowDown size={23} />
            </div>
          </div>
<button
  type="button"
  className="hero-cta"
  onClick={() => setShowAddForm(true)}
>
  <ChefHat size={18} /> Add Recipe
</button>
{showAddForm && (
  <form onSubmit={handleAddRecipe} className="add-recipe-form">
    <h2>Add New Recipe</h2>

    <input
      required
      placeholder="Recipe title"
      value={newRecipe.title}
      onChange={e => setNewRecipe({...newRecipe, title: e.target.value})}
    />

    <textarea
      required
      placeholder="Description"
      value={newRecipe.description}
      onChange={e => setNewRecipe({...newRecipe, description: e.target.value})}
    />

    <input
      required
      placeholder="Category"
      value={newRecipe.category}
      onChange={e => setNewRecipe({...newRecipe, category: e.target.value})}
    />

    <input
      required
      type="number"
      min="1"
      placeholder="Cooking time (minutes)"
      value={newRecipe.cookingTime}
      onChange={e => setNewRecipe({...newRecipe, cookingTime: e.target.value})}
    />

    <input
      required
      type="number"
      min="1"
      placeholder="Servings"
      value={newRecipe.servings}
      onChange={e => setNewRecipe({...newRecipe, servings: e.target.value})}
    />

    <textarea
      required
      placeholder="Ingredients (one per line)"
      value={newRecipe.ingredients}
      onChange={e => setNewRecipe({...newRecipe, ingredients: e.target.value})}
    />

    <textarea
      required
      placeholder="Instructions (one step per line)"
      value={newRecipe.instructions}
      onChange={e => setNewRecipe({...newRecipe, instructions: e.target.value})}
    />

    <button type="submit">Save Recipe</button>
    <button type="button" onClick={() => setShowAddForm(false)}>
      Cancel
    </button>
  </form>
)}

          <div className="filter-panel">
            <div className="category-tabs" role="group" aria-label="Filter recipes by meal type">
              {categories.map(item => (
                <button
                  type="button"
                  key={item}
                  className={'category-tab ' + (category === item ? 'selected' : '')}
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="filter-controls">
              <label className="search-box">
                <Search size={18} />
                <span className="sr-only">Search recipes</span>
                <input
                  type="search"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search recipes or ingredients"
                />
              </label>

              <label className="sort-box">
                <SlidersHorizontal size={16} />
                <span className="sr-only">Sort recipes</span>
                <select
                  aria-label="Sort recipes"
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="quickest">Quickest first</option>
                  <option value="slowest">Longest first</option>
                  <option value="servings">Most servings</option>
                  <option value="az">A to Z</option>
                </select>
              </label>
            </div>
          </div>

          <div className="results-row">
            <p>
              <strong>{results.length}</strong>{' '}
              {results.length === 1 ? 'recipe' : 'recipes'} to explore{' '}
              {savedOnly && (
                <span className="saved-indicator">
                  <Heart size={14} fill="currentColor" /> Showing saved
                </span>
              )}
            </p>

            <span>GOOD THINGS TAKE TIME · GOOD FOOD DOESN'T HAVE TO</span>
          </div>

          {results.length ? (
            <div className="recipe-grid">
              {results.map((recipe, index) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  index={index}
                  onOpen={setActiveRecipe}
                  onSave={onSave}
onDelete={handleDeleteRecipe}
onEdit={handleEditRecipe}
                  isSaved={saved.includes(recipe.id)}
isOwner={!!user && (recipe.createdBy?._id === user._id || recipe.createdBy === user._id)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon"><ChefHat size={32} /></div>
              <h3>No recipes found</h3>
              <p>
                Try another search or change your filters to find something delicious.
              </p>
              <button type="button" className="reset-btn" onClick={clear}>
                <RotateCcw size={16} /> Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="closing-note">
        <div className="container closing-inner">
          <div>
            <span>ONE MEAL AT A TIME</span>
            <h2>More joy in the <em>everyday.</em></h2>
          </div>

          <a
            href="#collection"
            onClick={e => {
              e.preventDefault();
              document.getElementById('collection')?.scrollIntoView({
                behavior: 'smooth'
              });
            }}
            className="closing-link"
          >
            Find your next favorite <ArrowRight size={19} />
          </a>
        </div>
      </section>

      <RecipeModal
        recipe={activeRecipe}
        onClose={() => setActiveRecipe(null)}
        onSave={onSave}
        isSaved={!!activeRecipe && saved.includes(activeRecipe.id)}
      />
    </>
  );
}
