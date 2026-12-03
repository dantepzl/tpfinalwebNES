class Personaje {
  constructor(imgQuietoIzq, imgQuietoDer, imgsIzq, imgsDer) {
    this.imgQuietoIzq = imgQuietoIzq;   
    this.imgQuietoDer = imgQuietoDer;   
    this.imgsIzq = imgsIzq;             
    this.imgsDer = imgsDer;             
    this.frameActual = 0;              
    this.direccion = 0;                 
    this.ultimaDireccion = 1;          
    this.ancho = 150;
    this.alto = 125;
    this.hitAncho = this.ancho * 0.1;
    this.hitAlto = this.alto * 0.5;
    this.x = width / 2;
    this.y = 360 - this.alto / 2;
    this.velocidad = 5;
  }
  
  mover() {
    this.direccion = 0;                
    if (keyIsDown(65)) {
      this.x -= this.velocidad;
      this.direccion = -1;
      this.ultimaDireccion = -1;
    }
    if (keyIsDown(68)) {
      this.x += this.velocidad;
      this.direccion = 1;
      this.ultimaDireccion = 1;
    }
    this.x = constrain(this.x, this.ancho / 2, width - this.ancho / 2);
    this.animar();
  }
  
  animar() {
    if (this.direccion == 0) {
      this.frameActual = 0; 
    } else if (frameCount % 6 == 0) {
      this.frameActual = (this.frameActual + 1) % this.imgsDer.length;
    }
  }
  
  dibujar() {
    imageMode(CENTER);
    let img;
    if (this.direccion == -1) {
      img = this.imgsIzq[this.frameActual];
    } else if (this.direccion == 1) {
      img = this.imgsDer[this.frameActual];
    } else if (this.ultimaDireccion == -1) {
      img = this.imgQuietoIzq;          
    } else {
      img = this.imgQuietoDer;
    }
    image(img, this.x, this.y, this.ancho, this.alto);
  }
}
