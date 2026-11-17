import React from 'react';
import {Clock3, Users, Bookmark, ArrowUpRight} from 'lucide-react';
export default function RecipeCard({recipe,index,onOpen,isSaved,onSave}) {
 return <article className="recipe-card" style={{'--delay':(index%8)*45+'ms'}}>
   <button type="button" className="card-image-button" onClick={()=>onOpen(recipe)} aria-label={'View '+recipe.title}>
    <div className={'recipe-image image-'+recipe.color}><img src={recipe.image} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=recipe.fallbackImage}} alt={'Food photograph illustrating '+recipe.title} loading="lazy"/><span className="card-img-arrow"><ArrowUpRight size={20}/></span></div>
   </button>
   <div className="recipe-card-content">
    <div className="recipe-overline"><span>{recipe.category} · {recipe.cuisine}</span><button type="button" className={'bookmark-button '+(isSaved?'is-bookmarked':'')} aria-label={isSaved?'Remove '+recipe.title+' from saved':'Save '+recipe.title} aria-pressed={isSaved} onClick={()=>onSave(recipe.id)}><Bookmark size={19} fill={isSaved?'currentColor':'none'}/></button></div>
    <button type="button" className="recipe-title-button" onClick={()=>onOpen(recipe)}><h3>{recipe.title}</h3></button>
    <p className="card-desc">{recipe.description}</p>
    <div className="card-meta"><span><Clock3 size={15}/> {recipe.time} min</span><span className="meta-sep"/><span><Users size={15}/> Serves {recipe.servings}</span><span className="tag-meta">{recipe.level}</span></div>
   </div>
 </article>;
}
