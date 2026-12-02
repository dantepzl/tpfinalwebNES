const sonidoClick = new Audio('sonido/click.mp3');
sonidoClick.volume = 0.1;

document.addEventListener('click', function (evento) {
  const boton = evento.target.closest('.nes-btn');
  if (!boton) return;  

  sonidoClick.currentTime = 0; 
  sonidoClick.play();         

  if (boton.tagName === 'A' && boton.href) {
    evento.preventDefault();    
    setTimeout(function () {
      window.location.href = boton.href;  
    }, 150);
  }
});