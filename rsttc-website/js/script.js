// Mobile nav toggle
document.getElementById('nav-toggle')?.addEventListener('click', function(){
  var nav = document.getElementById('main-nav');
  if(nav.classList.contains('open')) nav.classList.remove('open'); else nav.classList.add('open');
});

// Simple slider
(function(){
  var slides = document.querySelectorAll('.slides img');
  if(!slides.length) return;
  var i=0; var interval=5000; var timer;
  function show(n){
    slides.forEach(s=>s.classList.remove('active'));
    slides[n].classList.add('active');
  }
  function next(){ i = (i+1)%slides.length; show(i); }
  document.querySelector('.slider .next')?.addEventListener('click', function(){ next(); reset(); });
  document.querySelector('.slider .prev')?.addEventListener('click', function(){ i=(i-1+slides.length)%slides.length; show(i); reset(); });
  function reset(){ clearInterval(timer); timer=setInterval(next, interval); }
  show(i); timer=setInterval(next, interval);
})();
