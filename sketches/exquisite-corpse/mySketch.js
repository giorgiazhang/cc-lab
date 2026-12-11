function setup() {
  createCanvas(400, 600);
  angleMode(DEGREES);
}

function draw() {
  background(220);

push();

fill(0,0,0);

pop();

// Cap: orange oval

fill(245, 138, 7);
ellipse(200, 70, 90, 60);

// White dots inside the cap
push();
clip(capMask);

noStroke();
fill(255);

for (let x = 155; x <= 245; x += 8) {
  for (let y = 40; y <= 100; y += 8) {
    ellipse(x, y, 3, 3);
  }
}

pop();

function capMask() {
  ellipse(200, 70, 90, 60);
}
  push();
  noStroke();
  //face
  fill(235, 204, 171);
  beginShape();
  splineVertex(200, 55);
  splineVertex(170, 70);
  splineVertex(170, 120);
  splineVertex(200, 140);
  splineVertex(230, 120);
  splineVertex(230, 70);
  endShape(CLOSE);

  //arms
  fill(252, 202, 218);
  ellipse(200,290,240,300);
  pop();
	
// Glasses
  function drawGlasses(x, y) {
  fill(0,0,0)
  beginShape();
  splineVertex(160 + x, 90 + y);
  splineVertex(175 + x, 105 + y);
  splineVertex(195 + x, 93 + y);
  endShape(CLOSE);
}

	//necklace
  push();
  strokeWeight(2);
  noFill();
  arc(200, 145, 40, 30, 360, 180);
  ellipse(200, 165, 10, 10);
  pop();


	

  // left 
  drawGlasses(0, 0);
  
  // right
  push();
  translate(400, 0);
  scale(-1, 1);
  drawGlasses(0, 0);
  pop();
  
  //skirt
  function drawSkirt () {
  beginShape();
  splineVertex(140, 300);
  splineVertex(100, 500);
  splineVertex(200, 530);
  splineVertex(300, 500);
  splineVertex(260, 300);
  endShape(CLOSE);
  }
  fill(0,0,0,150);
  drawSkirt();
  
  
  push();  
  clip(mask);
  function mask() {
     //skirt
  drawSkirt();
  }
   strokeWeight(2)
   // Draw vertical lines using a loop.
  for (let x = 100; x < 320; x += 10) {
    line(x, 200, x, 550);
  }
  pop();
  
   //top
  fill(0,0,0)
  beginShape();
  splineVertex(200, 200);
  splineVertex(150, 180);
  splineVertex(160, 250);
  splineVertex(200, 275);
  splineVertex(240, 250);
  splineVertex(250, 180);
  endShape(CLOSE);

  //strap
  function drawStrap(x,y){
  beginShape();
  splineVertex(140 + x, 160);
  splineVertex(160 + x, 180);
  splineVertex(150 + x, 190);
  endShape(CLOSE);
  }
  drawStrap (0,0);

  push();
  translate(400, 0);
  scale(-1, 1);
  drawStrap(0, 0);
  pop();

	

  
  //sandals
  function drawSandal (x,y){
  fill(0,0,0)
  beginShape();
  splineVertex(165 + x, 530);
  splineVertex(150 + x, 540);
  splineVertex(160 + x, 550);
  splineVertex(170 + x, 550);
  splineVertex(180 + x, 540);
  endShape(CLOSE);
  }
  drawSandal (0,0);
  drawSandal(70,0);

}