let img;
let posx = 0;
let posy = 0;
let vel = 2;

function preload(){
  img = loadImage("damon.jpg");
}

function setup(){
  createCanvas(600, 400, WEBGL);
}

function draw() {
  background(220);

  if (keyIsDown(LEFT_ARROW))  posx -= vel;
  if (keyIsDown(RIGHT_ARROW)) posx += vel;
  if (keyIsDown(UP_ARROW))    posy -= vel;
  if (keyIsDown(DOWN_ARROW))  posy += vel;

  // Draw the image at the position
  image(img, posx, posy, 100, 100);
}