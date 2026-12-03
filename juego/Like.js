class Like {
  constructor(x, img) {
    this.x = x;                      
    this.y = -20;                    
    this.img = img;
    this.ancho = 60;
    this.alto = 60;
    this.velocidad = 3;
    this.pisoY = 360 - this.alto / 2; 
    this.enElPiso = false;           
    this.cuadrosEnPiso = 0;           
    this.duracionPiso = 300;          
    this.activa = true;               
  }
  
  mover() {
    if (!this.enElPiso) {
      this.y += this.velocidad;
      if (this.y >= this.pisoY) {
        this.y = this.pisoY;
        this.enElPiso = true;
      }
    } else {
      this.cuadrosEnPiso++;
      if (this.cuadrosEnPiso > this.duracionPiso) {
        this.activa = false; //desaparecen los likes que habian caido despues de un tiempo
      }
    }
  }
  
  dibujar() {
    if (this.cuadrosEnPiso > 240 && frameCount % 10 >= 5) {
      return;
    }
    imageMode(CENTER);
    image(this.img, this.x, this.y, this.ancho, this.alto);
  }
}
