let xCoordinates = [100, 400, 500, 200];
let Ringsize = 500

let currentSecond;
let clockSecond;


function setup() {
  createCanvas(600, 600);
  background(0);
  angleMode(DEGREES);
}

function draw() {

  // background
  background(100);


  //outtest ring
  fill(255, 233, 233);
  circle(300, 300, 525);

  // outer ring
  push();
  drawingContext.filter = 'blur(3px)';
  fill(231, 141, 171);
  circle(300, 300, Ringsize);
  pop();

  noFill();
  strokeWeight(2);
  stroke(231, 141, 171);
  push();
  fill(255, 233, 233);
  circle(300, 300, Ringsize - 200);
  fill(231, 141, 171);
  circle(300, 300, Ringsize - 255);
  fill(255, 233, 233);
  circle(300, 300, Ringsize - 275);
  pop();
  
  // empty circles
  push();
  //
  push();
  translate(300,300);
  rotate(90);
  translate(-300,-300);
  noStroke();
  fill(255, 182, 193);
  circle(xCoordinates[0], 300, 80);
  circle(xCoordinates[1], 130, 80);
  circle(xCoordinates[1], 470, 80);

  circle(xCoordinates[2], 300, 80);
  circle(xCoordinates[3], 130, 80);
  circle(xCoordinates[3], 470, 80);
  
  pop();

  //6triangles

  strokeWeight(5);
  stroke(231, 141, 171);
  noFill();
  translate(300, 300);

  triangle(-35, 0, 0, -200, 35, 0);

  rotate(60);
  triangle(-35, 0, 0, -200, 35, 0);

  rotate(60);
  triangle(-35, 0, 0, -200, 35, 0);

  rotate(60);
  triangle(-35, 0, 0, -200, 35, 0);

  rotate(60);
  triangle(-35, 0, 0, -200, 35, 0);

  rotate(60);
  triangle(-35, 0, 0, -200, 35, 0);

  pop();

  
  fill(255, 183, 182);
  circle(300, 300, Ringsize - 410);
  
  pop();

  // outer circles
  
  push();
  noStroke();
  fill(255, 183, 182);
  circle(xCoordinates[0], 300, 75);
  circle(xCoordinates[1], 130, 75);
  circle(xCoordinates[1], 470, 75);

  circle(xCoordinates[2], 300, 75);
  circle(xCoordinates[3], 130, 75);
  circle(xCoordinates[3], 470, 75);

  pop();


  // inner ring small 6

  push();
	
  noStroke();
  fill('pink');
  circle(300, 225, 60);
  circle(300, 375, 60);
  circle(365, 260, 60);
  circle(235, 260, 60);
  circle(365, 340, 60);
  circle(235, 340, 60);
  pop();

  flower(300, 220, "🌻");
  flower(300, 380, "🌹");
  flower(365, 260, "💮");
  flower(235, 260, "🌼");
  flower(365, 340, "🌼");
  flower(235, 340, "🌺");
  
  flower(100, 300, "🪷");
  flower(400, 130, "🌼");
  flower(400, 470, "🌹");
  flower(500, 300, "🪻");
  flower(200, 130, "🏵️");
  flower(200, 470, "🌸");

  push();
  currentSecond = second();
  clockSecond = floor(currentSecond / 5);

  if (clockSecond == 0) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(300, 225, 60);
  }

  if (clockSecond == 1) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(400, 130, 80);
  }

  if (clockSecond == 2) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(365, 260, 60);
  }
  
  if (clockSecond == 3) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(500, 300, 80);
  }

  if (clockSecond == 4) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(365, 340, 60);
  }

   if (clockSecond == 5) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(400, 470, 80);
  }
  
  if (clockSecond == 6) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(300, 380, 60);
  }
  
  if (clockSecond == 7) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(200, 470, 80);
  }

  if (clockSecond == 8) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(235, 340, 60);
  }
  
  if (clockSecond == 9) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(100, 300, 80);
  }

  if (clockSecond == 10) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(235, 260, 60);
  }

  if (clockSecond == 11) {
  drawingContext.filter = 'blur(5px)';
  strokeWeight(10);
  stroke(255,255,255);
  noFill();
  circle(200, 130, 80);

  push();
  fill(181, 126, 220);
  circle(300, 300,90);
  pop();

  }
  
   pop();
}


function flower(x, y, emoji) {
  textSize(40);
  textAlign(CENTER, CENTER);
  text(emoji, x, y);
  }
