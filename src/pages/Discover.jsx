import React from 'react';
import {useMemo,useState} from 'react';
import {Search,SlidersHorizontal,ArrowRight,ArrowDown,RotateCcw,Heart,Leaf,ChefHat} from 'lucide-react';
import {recipeData,categories} from '../data/recipes.js';
import RecipeCard from '../components/RecipeCard.jsx';
import RecipeModal from '../components/RecipeModal.jsx';

export default function Discover({saved,savedOnly,onSave,onResetSaved}){
 const [recipes] = useState(recipeData); // local structured mock records are loaded into React state
 const [search,setSearch]=useState('');
 const [category,setCategory]=useState('All recipes');
 const [sort,setSort]=useState('featured');
 const [activeRecipe,setActiveRecipe]=useState(null);
 const results=useMemo(()=>{
   const term=search.trim().toLowerCase();
   const filtered=recipes.filter(recipe=>(category==='All recipes'||recipe.category===category) && (!savedOnly||saved.includes(recipe.id)) && (!term||[recipe.title,recipe.description,recipe.category,recipe.cuisine,...recipe.ingredients].join(' ').toLowerCase().includes(term)));
   return filtered.sort((a,b)=>sort==='quickest'?a.time-b.time:sort==='servings'?b.servings-a.servings:sort==='az'?a.title.localeCompare(b.title):sort==='slowest'?b.time-a.time:recipes.indexOf(a)-recipes.indexOf(b));
 },[recipes,search,category,sort,savedOnly,saved]);
 const clear=()=>{setSearch('');setCategory('All recipes');setSort('featured');onResetSaved()};
 return <>
  <section className="hero"><div className="container hero-grid"><div className="hero-copy"><div className="micro-line"><span className="micro-dot"/> THE JOY OF EVERYDAY COOKING</div><h1>Good food.<br/><em>Simply made.</em></h1><p>Find something wonderful to cook today. Familiar ingredients, fresh ideas and recipes worth coming back to.</p><a className="hero-cta" href="#collection">Explore recipes <ArrowRight size={18}/></a><div className="hero-foot"><span className="hero-foot-icon"><Leaf size={18}/></span><span>Made for real kitchens<br/><strong>and everyday moments</strong></span></div></div><div className="hero-visual"><div className="hero-art-circle"><img src="/photos/r01.jpg" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src="/artwork/hero.svg"}} alt="Real photograph of a plated pasta dish"/></div><div className="hero-stamp">A LITTLE<br/><strong>LOVE</strong><br/>IN EVERY BITE <span>✳</span></div><div className="hero-side-note">FROM OUR KITCHEN TO YOURS</div></div></div></section>
  <section id="collection" className="collection"><div className="container"><div className="section-intro"><div><div className="section-kicker">THE RECIPE COLLECTION <span className="kicker-line"/></div><h2>What sounds <em>good today?</em></h2><p>Seasonal inspiration and comforting favorites for any kind of day.</p></div><div className="section-aside"><span>01 / CURATED RECIPES</span><ArrowDown size={23}/></div></div>
  <div className="filter-panel"><div className="category-tabs" role="group" aria-label="Filter recipes by meal type">{categories.map(item=><button type="button" key={item} className={'category-tab '+(category===item?'selected':'')} onClick={()=>setCategory(item)} aria-pressed={category===item}>{item}</button>)}</div><div className="filter-controls"><label className="search-box"><Search size={18}/><span className="sr-only">Search recipes</span><input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search recipes or ingredients"/></label><label className="sort-box"><SlidersHorizontal size={16}/><span className="sr-only">Sort recipes</span><select aria-label="Sort recipes" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="quickest">Quickest first</option><option value="slowest">Longest first</option><option value="servings">Most servings</option><option value="az">A to Z</option></select></label></div></div>
  <div className="results-row"><p><strong>{results.length}</strong> {results.length===1?'recipe':'recipes'} to explore {savedOnly&&<span className="saved-indicator"><Heart size={14} fill="currentColor"/> Showing saved</span>}</p><span>GOOD THINGS TAKE TIME · GOOD FOOD DOESN'T HAVE TO</span></div>
  {results.length?<div className="recipe-grid">{results.map((recipe,index)=><RecipeCard key={recipe.id} recipe={recipe} index={index} onOpen={setActiveRecipe} onSave={onSave} isSaved={saved.includes(recipe.id)}/>)}</div>:<div className="empty-state"><div className="empty-icon"><ChefHat size={32}/></div><h3>No recipes found</h3><p>Try another search or change your filters to find something delicious.</p><button type="button" className="reset-btn" onClick={clear}><RotateCcw size={16}/> Clear filters</button></div>}
  </div></section>
  <section className="closing-note"><div className="container closing-inner"><div><span>ONE MEAL AT A TIME</span><h2>More joy in the <em>everyday.</em></h2></div><a href="#collection" onClick={e=>{e.preventDefault();document.getElementById('collection')?.scrollIntoView({behavior:'smooth'});}} className="closing-link">Find your next favorite <ArrowRight size={19}/></a></div></section>
  <RecipeModal recipe={activeRecipe} onClose={()=>setActiveRecipe(null)} onSave={onSave} isSaved={!!activeRecipe&&saved.includes(activeRecipe.id)}/>
 </>;
}
