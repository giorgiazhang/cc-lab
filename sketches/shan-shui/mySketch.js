let steps = [6004, 1098, 7411, 7477, 5919, 6452, 3885];

let cameraUsage = [9, 1, 7, 8, 36, 8, 1];
let minWalk = [43, 52, 45, 53, 46, 43, 55];
let maxWalk = [87, 109, 88, 92, 98, 86, 98];
let db = [72, 72, 70, 70, 70, 70, 70];

let traderJoes = [1, 1, 0, 1, 0, 1, 0];

let chopSizes = [];

function setup() {
  createCanvas(600, 600);

  
  for (let i = 0; i < traderJoes.length; i++) {
    chopSizes[i] = random(5, 40);
  }
}



function draw() {
  background(220);
  drawMountain();
  drawTrees();
  drawTraderJoes();
  showCoordinates();
}
function drawMountain() {
  fill(100, 120, 100);
  noStroke();

  beginShape();

  vertex(0, 550);

  splineVertex(0, 450);
  splineVertex(50, map(steps[0], 1098, 7477, 450, 200));
  splineVertex(125, map(steps[1], 1098, 7477, 450, 200));
  splineVertex(200, map(steps[2], 1098, 7477, 450, 200));
  splineVertex(275, map(steps[3], 1098, 7477, 450, 200));
  splineVertex(350, map(steps[4], 1098, 7477, 450, 200));
  splineVertex(425, map(steps[5], 1098, 7477, 450, 200));
  splineVertex(500, map(steps[6], 1098, 7477, 450, 200));
  splineVertex(600, 450);

  vertex(600, 550);

  endShape(CLOSE);
}

function drawTrees() {
  for (let i = 0; i < cameraUsage.length; i++) {

    let x = 50 + i * 75;

    let r = map(minWalk[i], 43, 55, 50, 120);
    let g = map(maxWalk[i], 86, 109, 100, 180);
    let b = map(db[i], 70, 72, 50, 100);

    fill(r, g, b);
    noStroke();
    
    for (let j = 0; j < cameraUsage[i]; j++) {
      let y = 430 - j * 8;

      circle(x, y, 5);
    }
  }
}
function drawTraderJoes() {
  for (let i = 0; i < traderJoes.length; i++) {

    if (traderJoes[i] == 1) {

      let x = 50 + i * 75;
      let y = 50;
      let s = chopSizes[i];

      fill(180, 30, 40);
      noStroke();
      rect(x, y, s, s);
    }
  }
}
function showCoordinates() {
  let i = round((mouseX - 50) / 75);

  if (i >= 0 && i < steps.length) {
    fill(0);
    noStroke();
    textSize(14);

    text("Steps: " + steps[i], mouseX, mouseY);
  }
}

function mousePressed() {
  for (let i = 0; i < chopSizes.length; i++) {
    chopSizes[i] = random(5, 40);
  }
}