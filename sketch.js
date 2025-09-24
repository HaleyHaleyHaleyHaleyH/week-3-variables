//contents of sketch.js, copy and paste into your editor 

// global variables
let posX, posY, d;
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background("pink");
// Local variables
  posX = width/2;
  posY = width/2;
  d = 100;
}

function draw() {
  background("pink");
  stroke("red");
  strokeWeight(10);
  fill ("yellow");
  circle(posX,posY,d);
  stroke("blue");
  fill ("purple");
  circle(posX,posY,d/2);
  rectMode(CENTER);
  stroke("green");
  noFill();
  rect(posX,posY,d/1.5);
  
  posX +=1
  posY +=1 
}



