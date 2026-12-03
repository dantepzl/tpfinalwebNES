class Hate {
  constructor(x, y, img) {
    this.x = x;
    this.y = y;
    this.img = img;
    this.ancho = 55;
    this.alto = 55;
    this.velocidad = random(2, 5);   
    this.activa = true;
  }
  
  mover() {
    this.y += this.velocidad;
    if (this.y > height + this.alto) {
      this.activa = false;
    }
  }
  
  dibujar() {
    imageMode(CENTER);
    image(this.img, this.x, this.y, this.ancho, this.alto);
  }
}
