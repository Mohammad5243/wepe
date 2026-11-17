import React from 'react';
import {X,Clock3,Users,ChefHat,Bookmark} from 'lucide-react';
export default function RecipeModal({recipe,onClose,onSave,isSaved}){
 React.useEffect(()=>{
  if(!recipe)return;
  const old=document.body.style.overflow;
  document.body.style.overflow='hidden';
  const handle=e=>{if(e.key==='Escape')onClose()};
  document.addEventListener('keydown',handle);
  return ()=>{document.body.style.overflow=old;document.removeEventListener('keydown',handle)};
 },[recipe,onClose]);
 if(!recipe)return null;
 return <div className="modal-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}} role="presentation"><section className="recipe-modal" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
   <button type="button" className="modal-close" onClick={onClose} aria-label="Close recipe"><X size={22}/></button>
   <div className={'modal-art image-'+recipe.color}><img src={recipe.image} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=recipe.fallbackImage}} alt={'Food photograph illustrating '+recipe.title}/></div>
   <div className="modal-content"><div className="eyebrow">{recipe.category} / {recipe.cuisine}</div><h2 id="modal-heading">{recipe.title}</h2><p className="modal-intro">{recipe.description}</p>
    <div className="modal-stats"><span><Clock3 size={18}/> {recipe.time} minutes</span><span><Users size={18}/> {recipe.servings} servings</span><span><ChefHat size={18}/> {recipe.level}</span></div>
    <button type="button" className={'modal-save '+(isSaved?'modal-save-active':'')} onClick={()=>onSave(recipe.id)}><Bookmark size={17} fill={isSaved?'currentColor':'none'}/>{isSaved?'Saved to your list':'Save this recipe'}</button>
    <div className="modal-detail-grid"><div><h3>What you'll need</h3><ul className="ingredients">{recipe.ingredients.map(item=><li key={item}>{item}</li>)}</ul></div><div><h3>Let's make it</h3><ol className="method">{recipe.steps.map(step=><li key={step}>{step}</li>)}</ol></div></div>
   </div>
 </section></div>;
}
