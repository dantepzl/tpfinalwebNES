class Juego {
  constructor() {
    this.estado = "inicio";
    this.botonJugar = { x: 250, y: 250, w: 130, h: 45, txt: "MANDALE PLAY" };
    this.botonCreditos = { x: 420, y: 250, w: 130, h: 45, txt: "CRÉDITOS" };
    this.botonVolver = { x: 335, y: 340, w: 130, h: 45, txt: "VOLVER" };
    this.botonReintentar ={ x: 250, y: 250, w: 130, h: 45, txt: "REINTENTAR" };
    this.botonInicio = { x: 420, y: 250, w: 130, h: 45, txt: "AL INICIO" }; 
    this.intervaloHate = 50;
    this.intervaloLike = 90;
    this.reiniciarPartida();
  }
  
  reiniciarPartida() {
    this.personaje = new Personaje(imgYaoQuietoIzq, imgYaoQuietoDer, imgsYaoIzq, imgsYaoDer);    
    this.enemigo = new Enemigo(imgDukiDer, imgDukiIzq, imgHate);
    this.hates = []; 
    this.cuadros = 0;    
    this.likes = [];
    this.puntaje = 0;
    this.duracion = 60;
    this.inicio = millis ();
    this.enemigo = new Enemigo(imgDukiDer, imgDukiIzq, imgHate);
  }  
  
  hayColisionPersonaje(o) {
    return abs(o.x - this.personaje.x) < (o.ancho + this.personaje.hitAncho) / 2 &&
         abs(o.y - this.personaje.y) < (o.alto + this.personaje.hitAlto) / 2;
  }
  
  hayColision(a, b) {
  return abs(a.x - b.x) < (a.ancho + b.ancho) / 2 &&
         abs(a.y - b.y) < (a.alto + b.alto) / 2;
  }
  
   dibujarInicio() {
    imageMode(CORNER);
    image(imgInicio, 0, 0, width, height);
    fill (0, 150);
    noStroke ();
    rect(60, 70, width - 120, 120, 10);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(16);
    text("Mueve a Yao con las teclas A (izquierda) y D (derecha) y esquivá el hate de Duki.", width / 2, 120);
    text("Aguantá 60 segundos con una sola vida", width / 2, 150);
    this.dibujarBoton(this.botonJugar);
    this.dibujarBoton(this.botonCreditos);
  }
 
  
  
  dibujar() {
    background(25, 25, 40);
    if (this.estado == "inicio") {
      this.dibujarInicio();
    } else if (this.estado == "jugando") {
      this.dibujarPartida();
    } else if (this.estado == "perdiste") {
      this.dibujarPerdiste();
    } else if (this.estado == "ganaste") {
      this.dibujarGanaste();
    } else if (this.estado == "creditos") {
      this.dibujarCreditos();
    }
  }
  
  tiempoRestante() {
    let transcurrido = (millis() - this.inicio) / 1000;
    return max(0, this.duracion - transcurrido);
  }
  
  dibujarPerdiste() {
    imageMode(CORNER);
    image(imgPerdiste, 0, 0, width, height);
    fill(0, 150);
    noStroke();
    rect(60, 50, width - 120, 150, 10);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(44);
    text("PERDISTE", width / 2, 90);
    textSize(18);
    text("Duki te hizo pelota.", width / 2, 150);
    this.dibujarBoton(this.botonReintentar);
    this.dibujarBoton(this.botonInicio);
 }
 
 
 dibujarGanaste() {
  imageMode(CORNER);
  image(imgGanaste, 0, 0, width, height);
  fill(0, 150);
  noStroke();
  rect(60, 50, width - 120, 170, 10);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(44);
  text("¡LA ROMPISTE!", width / 2, 80);
  textSize(18);
  text("Juntaste " + this.puntaje + " likes", width / 2, 140);
  text(this.mensajeFinal(), width / 2, 180);
  this.dibujarBoton(this.botonReintentar);
  this.dibujarBoton(this.botonInicio);
 }
 
 dibujarCreditos() {
  imageMode(CORNER);
  image(imgCreditos, 0, 0, width, height);
  
  fill(0,150);
  noStroke();
  rect(300, 10, 200, 50, 10);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(30);
  text("CRÉDITOS", width / 2, 35);
  
  fill(0, 150);
  rect(40, 225, width - 80, 105, 10);
  fill(255);
  textSize(16);
  text("Alumnos: Dante Paz (127009/8) y Eric Parra (125655/6)", width / 2, 245);
  text("Comisión 3 - Prof. David Bedoian", width / 2, 270);
  text("Juego inspirado en el de Fernanfloo", width / 2, 295);
  text("Imágenes y sonidos sacados de Youtube, Google y geminiAI", width / 2, 318);
  this.dibujarBoton(this.botonVolver);
 }
  
   
 mensajeFinal() {
   if (this.puntaje >= 28) {
     return "¡WTF SOS LA MAQUINA! sos la viralidad en persona.";
   }else if (this.puntaje >= 14) {
     return "Zafaste ehh. Ni fu ni fa.";
   } else {
     return "Injunable maestro, pero bueh ganaste, felicidades.";
   }
 }
 

  dibujarPartida() {
    imageMode(CORNER);
    image(imgFondo, 0, 0, width, height);
    
    this.cuadros++;    
    this.personaje.mover();
    this.personaje.dibujar();
    this.enemigo.mover();
    this.enemigo.dibujar();
    
    if (this.cuadros % this.intervaloHate == 0) {
      this.hates.push(this.enemigo.tirarHate());
    }    
//=============================================aparicion de likes a recolectar
    if (this.cuadros % this.intervaloLike == 0) {
      this.likes.push(new Like(random(40, 760), imgLike));
    }   
    for (let i = 0; i < this.likes.length; i++) {
      this.likes[i].mover();
      this.likes[i].dibujar();
      if (this.likes[i].enElPiso && this.hayColision(this.likes[i], this.personaje)) {
        this.puntaje++;
        sndLike.play();
        this.likes[i].activa = false;
      }
    }
    for (let i = this.likes.length - 1; i >= 0; i --) {
      if (!this.likes[i].activa) {
        this.likes.splice (i, 1);
      }
    }            
//=============================================el hate cae y se dibuja
    for (let i = 0; i <this.hates.length; i++) {
      this.hates[i].mover();
      this.hates[i].dibujar();
      if (this.hayColisionPersonaje(this.hates[i])) {
        this.estado = "perdiste"; //al primer toque
        sndMusica.stop();
        sndPerder.play();
        break;
      }
    }
//=============================================saca los hates que ya se fueron    
    for (let i = this.hates.length - 1; i >= 0; i--) {
      if (!this.hates[i].activa) {
        this.hates.splice(i, 1);
      }
    }   
    let t = ceil(this.tiempoRestante());
//=============================================panel de likes
    fill(0, 150);                
    stroke(255, 200, 0);         
    strokeWeight(3);
    rect(15, 12, 160, 44, 12);   
    noStroke();
    fill(255, 200, 0);           
    textAlign(CENTER, CENTER);   
    textSize(24);
    text("Likes: " + this.puntaje, 95, 35);
//=============================================panel de tiempo
    fill(0, 150);
    stroke(255, 200, 0);
    strokeWeight(3);
    rect(width - 175, 12, 160, 44, 12);
    noStroke();
    if (t <= 10) {
      fill(255, 60, 60);
    } else {
        fill (255);
      }
      text("tiempo: " + t, width - 95, 35);
      strokeWeight(1);
      
    if (this.estado == "jugando" && this.tiempoRestante() <= 0) {
      this.estado = "ganaste";
      sndMusica.stop();
      sndGanar.play();
    }
  }




  dibujarBoton(b) {
    if (this.mouseSobre(b)) {
      fill(255, 140, 0);
    } else {
      fill(255, 200, 0);
    }
    stroke(30);
    strokeWeight(2);
    rect(b.x, b.y, b.w, b.h, 8);
    noStroke();
    strokeWeight(1);
    fill(30);
    textAlign(CENTER, CENTER);
    textSize(14);
    text(b.txt, b.x + b.w / 2, b.y + b.h / 2);
  }





  mouseSobre(b) {
    return mouseX > b.x && mouseX < b.x + b.w &&
           mouseY > b.y && mouseY < b.y + b.h;
  }




  clic() {
    sndClick.play();
    if (this.estado == "inicio") {
      if (this.mouseSobre(this.botonJugar)) {
        this.reiniciarPartida();
        this.estado = "jugando";
        sndMusica.play();
      } else if (this.mouseSobre(this.botonCreditos)) {
        this.estado = "creditos";
      }
    } else if (this.estado == "perdiste" || this.estado == "ganaste") {
      if (this.mouseSobre(this.botonReintentar)) {
        this.reiniciarPartida();
        this.estado = "jugando";
        sndMusica.play();
      } else if (this.mouseSobre(this.botonInicio)) {
        this.estado = "inicio";
      }
    }else if (this.estado == "creditos") {
      if (this.mouseSobre(this.botonVolver)) {
        this.estado = "inicio";
      }
    }
  
  }

}
