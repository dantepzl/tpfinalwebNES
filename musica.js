const musica = new Audio('sonido/comeviral.mp3');
musica.loop = true;     
musica.volume = 0.1;    

musica.addEventListener('loadedmetadata', function () {
  const guardado = parseFloat(sessionStorage.getItem('musicaTiempo'));
  if (guardado) musica.currentTime = guardado % musica.duration;
});

musica.play().catch(function () {
  document.addEventListener('click', function () { musica.play(); }, { once: true });
});

window.addEventListener('pagehide', function () {
  sessionStorage.setItem('musicaTiempo', musica.currentTime);
});