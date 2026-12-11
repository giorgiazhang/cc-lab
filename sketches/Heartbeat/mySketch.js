function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
  

}

function drawMove(){
  stroke(255,100,150);
  strokeWeight(3);
  //sliding part
   let move = frameCount % 100;

  for (let x = -600; x < 600; x += 8) {
    line(x + move, 0, x + move, 600);
  }
}


function drawHeart(x, y) {
  push();
  translate(x, y);

  noStroke();
  fill(255, 100, 150);

  arc(50, 50, 105, 105, 140, 320);
  arc(130, 50, 105, 105, 220, 40);
  triangle(10, 83, 90, 15, 170, 83);
  triangle(10, 83, 90, 160, 170, 83);

  pop();
}


function draw() {
  background(200);


  
  push();
  drawHeart(210,240);
  pop();

  push();
  clip(mask);
  stroke(255,100,150);
  for (let x = 100; x < 500; x += 5) {
	if (x % 5 == 0) {
	line(x, 80, x, 450);
    }
  }
  function mask() {
  scale(1.5);
  drawHeart(110,130);
 }
  pop();

   push();
  clip(mask);
  stroke(255,100,150);
  strokeWeight(3);
  //sliding part
  for (let x = 130; x < 280; x += 10) {
	if (x % 10 == 0) {
	line(x, 150, x, 250);
    }
  }
  function mask() {
  scale(1.5);
  drawHeart(110,130);
 }
  pop();

  drawMove();

}