let c1,c2;
let x,y;

function setup() {
	createCanvas(400, 400);
	angleMode(DEGREES);
	 background(200);

//sky
	c1 = color(255, 182, 193);
	c2 = color(255, 179, 138,10);
	
   for(let y=0; y<height; y++){
    n = map(y,0,height,0,1);
    let newc = lerpColor(c1,c2,n);
    stroke(newc);
    line(0,y,width, y);
   }
	
}

	function mousePressed() {
  noFill();
	stroke(42, 126, 25)
	strokeWeight(2);
	circle(mouseX,mouseY,random(20,40));
}
function draw() {
	  //background(255);
	
  noStroke();
	
//buildings

	function building(x, y) {
	push();
	translate(x, y);
	
	fill(194, 120, 71)
	rect(30, 100,70, 150);

	//shadow
	fill(77, 46, 25)
	beginShape();
  // Add vertices.
  vertex(20, 110);
  vertex(30, 100);
  vertex(30, 250);
  vertex(20, 250);

  // Stop drawing the shape.
  endShape(CLOSE);
	pop();
	}

push();
scale(1.5)
building(120, -50);
pop();


push();
scale(1.3)
building(20, -50);
pop();


push();
scale(0.8)
building(180, 80);
pop();

push();
scale(0.7)
building(450, 180);
pop();

push();
scale(0.8)
building(-25, 150);
pop();


	//grass
		fill(79,121,66)
	rect(0,250,400, 400);

	//lake
	fill(0,71,171)
	ellipse(200, 300, 200, 40);

	
	//road
	noFill();
	stroke(145, 132, 80); 
	strokeWeight(2);
   line(0, 400, 120,310);
	line(280, 310, 400,400);
	
	line(0, 300, 100,295);
	line(300, 295, 400,300);

	line(0, 300, 100,295);
	line(300, 295, 400,300);

	line(0, 250, 150,280);
	line(250, 280, 400,250);

	//bike
	push();
	
	noFill();
	stroke(255, 255, 255); 
	strokeWeight(2);
	
	line(170, 265, 190,270);
	line(180, 270, 185, 315);
	circle(180, 350, 70);
	circle(50, 350, 70);
	triangle(80, 320, 100, 370, 180, 290);
	pop();

	//bridge
	noFill();
	stroke(249, 234, 154,200); 
	strokeWeight(20);
	arc(200, 300, 200, 100, 180, 360);
	stroke(255,255,255); 
	strokeWeight(4);
	arc(200, 300, 215, 120, 180, 360);

	//bench
	push();
	strokeWeight(2);
	rect(270, 300, 100,10);
	rect(270, 315, 100,10);
	rect(270, 330, 100,10);
	rect(260, 330, 120,10);
	rect(270, 330, 100,30);
	pop();

	//tree
	noFill();
	stroke(42, 126, 25)
	strokeWeight(2);
	circle(50, 150, 50);
	circle(100, 180, 80);
	circle(200, 130, 70);
	circle(300, 150, 60);
	circle(350, 200, 30);

	
}	