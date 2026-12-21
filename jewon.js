const root=document.documentElement;
const toggle=document.querySelector('button');
function setTheme(dark){
  root.classList.toggle('dark',dark);
  toggle.textContent=dark?'☀':'◐';
  toggle.setAttribute('aria-pressed',String(dark));
}
let dark=matchMedia('(prefers-color-scheme: dark)').matches;
try{dark=JSON.parse(localStorage.jewonDark)}catch{}
setTheme(dark);
toggle.onclick=()=>{
  setTheme(dark=!dark);
  try{localStorage.jewonDark=JSON.stringify(dark)}catch{}
};
function progress(){
  document.querySelector('#progress').style.width=100*scrollY/Math.max(1,root.scrollHeight-innerHeight)+'%';
}
addEventListener('scroll',progress);
new ResizeObserver(progress).observe(document.body);
