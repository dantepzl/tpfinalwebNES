class Enemigo {
  constructor(imgDer, imgIzq, imgHate) {
    this.imgDer = imgDer;     
    this.imgIzq = imgIzq;
    this.imgHate = imgHate;
    this.ancho = 140;
    this.alto = 110;
    this.x = 100;         
    this.y = 45;          
    this.velocidad = 3;
    this.direccion = 1;
  }

  mover() {
    
//======================================cambia de velocidad
    if (frameCount % 90 == 0) {
  this.velocidad = random(2, 10);
  }
  this.x += this.velocidad * this.direccion;
//======================================al chocar cambia de lado y velocidad entre 2 y 8
  if (this.x > width - this.ancho / 2) {
    this.x = width - this.ancho / 2;  
    this.direccion = -1;               
    this.velocidad = random(4, 8);     
  } else if (this.x < this.ancho / 2) {
    // Se pasó del borde izquierdo
    this.x = this.ancho / 2;
    this.direccion = 1;                
    this.velocidad = random(4, 8);
  }
}
  
  tirarHate() {
    return new Hate(this.x, this.y + this.alto / 2, this.imgHate);
  }
  
  dibujar() {
    imageMode (CENTER);
    if (this.direccion == 1) {
      image(this.imgDer, this.x, this.y, this.ancho, this.alto);
    } else {
      image(this.imgIzq, this.x, this.y, this.ancho, this.alto);
    }
  }
}
  
