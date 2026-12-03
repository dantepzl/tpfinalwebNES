//Dante Paz (127009/8) y Eric Parra (125655/6) 
//comision 3, prof David Bedoian
//TPfinal parte 2 
//linkvideo:no estuvo

let juego; 
let imgYaoQuietoIzq, imgYaoQuietoDer;
let imgsYaoIzq = [];
let imgsYaoDer = [];
let imgDuki;
let imgHate;
let imgLike;
let sndMusica;
let sndClick;
let sndLike;
let sndPerder;
let sndGanar;
let imgFondo;
let imgDukiDer, imgDukiIzq;
let imgInicio;
let imgGanaste;
let imgCreditos;
let imgPerdiste;

function setup() {
  createCanvas (800, 400);
  frameRate (60);
  sndMusica.setVolume(0.07);
  sndClick.setVolume(0.1);
  sndLike.setVolume(0.06);
  sndPerder.setVolume(0.07);
  sndGanar.setVolume(0.5);
  juego = new Juego();
}

function preload() {
  imgYaoQuietoIzq = loadImage("data/yao_quieto_izq.png");
  imgYaoQuietoDer = loadImage("data/yao_quieto_der.png");
  for (let i = 1; i <= 4; i++) {
    imgsYaoIzq.push(loadImage("data/yao_izq" + i + ".png"));
    imgsYaoDer.push(loadImage("data/yao_der" + i + ".png"));
  }
  imgDukiDer = loadImage("data/duki_der.png");
  imgDukiIzq = loadImage("data/duki_izq.png");
  imgHate = loadImage("data/hate.png");
  imgLike = loadImage("data/like.png");
  imgFondo = loadImage("data/fondo.png");
  sndMusica = loadSound ("data/audio/cancion.mp3");
  sndClick = loadSound ("data/audio/click.mp3");
  sndLike = loadSound ("data/audio/like.mp3");
  sndPerder = loadSound ("data/audio/perder.mp3");
  sndGanar = loadSound ("data/audio/ganar.mp3");
  imgInicio = loadImage ("data/inicio.png");
  imgGanaste = loadImage ("data/ganaste.png");
  imgCreditos = loadImage ("data/creditos.png");
  imgPerdiste = loadImage("data/perdiste.png");
  
}


function draw() {
  juego.dibujar();

}


function mousePressed() {
  juego.clic(); 
}
