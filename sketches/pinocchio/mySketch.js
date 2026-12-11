let bowR = 255;
let bowG = 0;
let bowB = 0;
let opacity = 0;

function setup() {
	createCanvas(400, 400);
	angleMode(DEGREES);
}

function draw() {
	background(100); 

	//clothes
	push();
	fill(251, 219, 147);
	arc(220, 440, 320, 300, 180, 0);
	pop();
	arc(220, 260, 180, 200, 20, 160);
	
	//head
	push();
	fill(251, 216, 190);
	beginShape();
	splineVertex(160, 110);
	splineVertex(290, 110);
	splineVertex(280, 260);
	splineVertex(160, 270);
	endShape(CLOSE);
	pop();

	//hair left
	push();
	fill(16, 12, 7);
	beginShape();
	splineVertex(140, 170);
	splineVertex(170, 100);
	splineVertex(260, 90);
	splineVertex(250, 120);
	endShape(CLOSE);
	pop();

	//hair right
	push();
	fill(16, 12, 7);
	beginShape();
	splineVertex(300, 120);
	splineVertex(300, 200);
	splineVertex(260, 120);
	endShape(CLOSE);
	pop();

	//hat
	push();
	fill(251, 219, 147);
	beginShape();
	vertex(170, 110);
	vertex(240, 15);
	vertex(300, 20);
	vertex(290, 110);
	endShape(CLOSE);

	beginShape();
	vertex(140, 110);
	vertex(170, 95);
	vertex(260, 95);
	vertex(300, 110);
	vertex(320, 135);
	vertex(305, 135);
	vertex(260, 115);
	vertex(175, 115);
	vertex(140, 125);
	endShape(CLOSE);
	pop();

	//nose
	let noseLength = map(mouseX, 0, width, 40, 100);

	push();
	fill(251, 216, 190);
	beginShape();
	splineVertex(170 - noseLength, 225);
	splineVertex(170 - noseLength, 210);
	splineVertex(170, 210);
	splineVertex(170, 225);
	endShape(CLOSE);
	pop();
		
	//eyes
	ellipse(155, 190, 20, 30);
	push();
	fill(16, 12, 7);
	ellipse(160, 190, 10, 15);
	pop();
	ellipse(200, 190, 20, 30);
		push();
	fill(16, 12, 7);
	ellipse(205, 190, 10, 15);
	pop();

	//ear
	push();
	fill(251, 216, 190);
	ellipse(280, 210, 25, 40);
	pop();
	
	//cheek
	push();
	noStroke();
	fill(225, 112, 112,opacity);
	ellipse(230, 220, 40, 40);
	pop();

	//mouth
	beginShape();
	splineVertex(165, 240);
	splineVertex(185, 245);
	splineVertex(205, 235);
	endShape();

	//bow
	push();
	fill(bowR, bowG, bowB);
	beginShape();
	splineVertex(180, 300);
	splineVertex(180, 320);
	splineVertex(240, 300);
	splineVertex(240, 320);
	endShape(CLOSE);
	pop();
}

function mousePressed() {
	bowR = random(0, 255);
	bowG = random(0, 255);
	bowB = random(0, 255);
	opacity = random(0, 255);
}