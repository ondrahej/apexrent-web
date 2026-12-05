/* /auta + /en/cars – po kliknutí na filtr posun na začátek výsledků ještě PŘED přefiltrováním,
   aby se po zkrácení seznamu stránka neocitla dole u patičky */
(function(){
  var vyber=document.getElementById('vyber'),filtr=document.getElementById('filtr');
  if(!vyber||!filtr)return;
  var html=document.documentElement;
  var nahoru=function(){
    var y=Math.max(0,vyber.getBoundingClientRect().top+scrollY-96);
    if(scrollY>y+8){var sb=html.style.scrollBehavior;html.style.scrollBehavior='auto';scrollTo(0,y);html.style.scrollBehavior=sb}
  };
  var SPOUST='button.typ,button[data-mist],.sed button,button[data-sed],#zrus,#zrusit';
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest(SPOUST))nahoru()},true);
  filtr.addEventListener('change',nahoru,true);
})();
