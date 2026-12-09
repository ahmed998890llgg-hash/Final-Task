// Small LocalStorage helper with safe fallbacks.
window.Store = {
  get(key, fallback=[]){try{const value=JSON.parse(localStorage.getItem(key));return value ?? fallback}catch{return fallback}},
  set(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}},
  toggleArray(key,value){const list=this.get(key,[]);const next=list.includes(value)?list.filter(x=>x!==value):[...list,value];this.set(key,next);return next}
};