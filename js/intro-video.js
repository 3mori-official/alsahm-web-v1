/* extracted from inline <script> */
(function(){
  var box=document.getElementById('introBox'), v=document.getElementById('introVideo'), b=document.getElementById('introPlay');
  if(!box||!v||!b) return;
  b.addEventListener('click',function(){
    v.controls=true;
    var p=v.play();
    if(p&&p.catch){p.catch(function(){v.controls=false;});}
  });
  v.addEventListener('playing',function(){box.classList.add('is-playing');b.classList.add('is-hidden');});
  v.addEventListener('ended',function(){box.classList.remove('is-playing');b.classList.remove('is-hidden');});
})();
