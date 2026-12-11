let scene = 1;
let ending = 0;

let lane = 1;
let laneY = [130, 205, 280, 355];

let carrots = 21;
let startTime = 0;
let gameDuration = 60000;

let roadObjects = [];
let canMove = true;
let gameFrames = 0;

let outfit = 0;
let accessories = [];
let accessoryX = [370, 430, 490];

// Images
let zongzi1;
let zongzi2;
let carrotImg;
let doorImg;
let dogImg;
let houseImg;
let chefImg;

let loadedFiles = 0;
let totalFiles = 10;



// SETUP 

function setup() {
  createCanvas(600, 400);
  textFont("Hardpixel");

  loadImage("zongzi1.png", function(img) {
    zongzi1 = img;
    loadedFiles++;
  });

  loadImage("zongzi2.png", function(img) {
    zongzi2 = img;
    loadedFiles++;
  });

  loadImage("carrot.png", function(img) {
    carrotImg = img;
    loadedFiles++;
  });

  loadImage("door.png", function(img) {
    doorImg = img;
    loadedFiles++;
  });

  loadImage("dog.png", function(img) {
    dogImg = img;
    loadedFiles++;
  });

	loadImage("ribbon.png", function(img) {
  accessories[0] = img;
  loadedFiles++;
});

loadImage("tie.png", function(img) {
  accessories[1] = img;
  loadedFiles++;
});

loadImage("helmet.png", function(img) {
  accessories[2] = img;
  loadedFiles++;
});

loadImage("house.png", function(img) {
  house = img;
  loadedFiles++;
});

loadImage("chef.png", function(img) {
  chef = img;
  loadedFiles++;
});

loadFont(
  "Hardpixel.OTF",
  function(font) {
    Hardpixel = font;
    textFont(Hardpixel); // Apply the loaded font.
    console.log("Font loaded!");
  },
  function(error) {
    console.log("Font failed:", error);
  }
);

	
}

// DRAW LOOP

function draw() {
  if (loadedFiles < totalFiles) {
    background(255, 235, 210);
    noStroke();
    fill(40);
    textAlign(CENTER, CENTER);
    textSize(18);
    text(
      "Loading pictures: " + loadedFiles + " / " + totalFiles,
      300,
      180
    );

    textSize(13);
    text("If loading stops, check your filenames.", 300, 220);
    return;
  }

  switch (scene) {
    case 1:
      drawBeginning();
      break;

    case 2:
      drawGame();
      break;

    case 3:
      drawEnding();
      break;
  }
}

// DRAW ZONGZI 

function drawZongzi(x, y, running) {
  imageMode(CENTER);

  if (running && frameCount % 16 >= 8) {
    image(zongzi2, x, y, 100, 80);
  } else {
    image(zongzi1, x, y, 100, 80);
  }

  // Each accessory has its own position and size.
  if (outfit === 0) {
    // Ribbon near the neck
    image(accessories[0], x + 24, y - 12, 30, 30);
  } else if (outfit === 1) {
    // Tie below the neck
    image(accessories[1], x + 30, y + 8, 22, 38);
  } else if (outfit === 2) {
    // Helmet above the head
   image(accessories[2], x + 30, y - 18, 38, 30);
  }
}

// SCENE 1

function drawBeginning() {
  background(255, 235, 210);

  noStroke();
  fill(50);
  textAlign(CENTER, CENTER);

  textSize(28);
  text("Help Zongzi Find Home!", 300, 40);

  textSize(15);
  text("Zongzi has just been adopted!", 300, 80);
  text("Help him find his way home.", 300, 103);
  text("Collect snack carrots on the way. Avoid wrong doors and other dogs.", 300, 126);
  text("Used △ / ▽ to move. Survive for 60 seconds!", 300, 149);
  drawZongzi(180, 250, false);

  fill(50);
  textSize(14);
  text("Ready to go home?", 180, 292);

  drawCloset();
  drawButton(240, 325, 120, 45, "START");
}

// CLOSET 
function drawCloset() {
  stroke(120, 80, 55);
  strokeWeight(3);
  fill(190, 140, 100);
  rect(330, 180, 200, 125, 6);

  noStroke();
  fill(255, 245, 225);
  rect(340, 190, 180, 105, 3);

  fill(50);
  textAlign(CENTER, CENTER);
  textSize(14);
  text("Choose an accessory:", 430, 210);

  imageMode(CENTER);

  for (let i = 0; i < accessories.length; i++) {
    if (outfit === i) {
      fill(255, 210, 130);
    } else {
      fill(245);
    }

    stroke(160, 120, 80);
    strokeWeight(1);
    rect(accessoryX[i] - 25, 230, 50, 50, 6);

    noStroke();
    image(accessories[i], accessoryX[i], 255, 40, 40);
  }
}
// SCENE 2 

function drawGame() {
  background(100, 145, 110);
  drawRoad();

  // Arrow-key
  let upHeld = keyIsDown("ArrowUp");
  let downHeld = keyIsDown("ArrowDown");

  // Move one lane per press.
  if (canMove) {
    if (upHeld) {
      if (lane > 0) {
        lane--;
      }

      canMove = false;
    } else if (downHeld) {
      if (lane < laneY.length - 1) {
        lane++;
      }

      canMove = false;
    }
  }

  // Release both arrow keys before moving again.
  if (!upHeld && !downHeld) {
    canMove = true;
  }

  // Timer
  let remaining = max(
    0,
    ceil((gameDuration - (millis() - startTime)) / 1000)
  );

  noStroke();
  fill(255);
  textSize(18);

  textAlign(LEFT, CENTER);
  text("Carrots: " + carrots, 20, 30);

  textAlign(RIGHT, CENTER);
  text("Time: " + remaining + "s", 580, 30);

  textAlign(CENTER, CENTER);
  textSize(13);
  text("UP / DOWN to change lanes", 300, 65);

  if (remaining <= 0) {
    ending = 3;
    scene = 3;
    return;
  }

  // Remove objects that leave the screen.
  // Stationary dogs disappear after 5 seconds.
  for (let i = roadObjects.length - 1; i >= 0; i--) {
    let obj = roadObjects[i];

    if (
      obj.x < -50 ||
      (obj.type === "dog" && millis() - obj.createdAt > 2000)
    ) {
      roadObjects.splice(i, 1);
    }
  }

  gameFrames++;

  if (gameFrames % 60 === 0) {
    generateObject();
  }

  // Move, display and check collisions.
  for (let i = roadObjects.length - 1; i >= 0; i--) {
    let obj = roadObjects[i];

    obj.move();
    obj.display();

    if (
      abs(obj.x - 100) < 35 &&
      obj.y === laneY[lane]
    ) {
      if (obj.type === "carrot") {
        carrots++;
        roadObjects.splice(i, 1);
      } else if (obj.type === "house") {
        ending = 1;
        scene = 3;
        return;
      } else if (obj.type === "dog") {
        ending = 2;
        scene = 3;
        return;
      }
    }
  }

  drawZongzi(100, laneY[lane], true);
}

//ROAD 

function drawRoad() {
  noStroke();
  fill(75);
  rect(0, 90, 600, 310);

  stroke(255);
  strokeWeight(2);

  // Three dividing lines create four lanes.
  for (let i = 1; i < 4; i++) {
    let y = 90 + i * 77.5;

    for (let x = 0; x < 600; x += 45) {
      line(x, y, x + 25, y);
    }
  }

  noStroke();
}

//GENERATE OBJECTS 

function generateObject() {
	
  
  let types = ["carrot", "carrot", "house", "house", "dog"];
  let type = random(types);
  let randomLane = floor(random(4));

  if (type === "dog") {
    let availableLanes = [];

    for (let i = 0; i < laneY.length; i++) {
      // Dogs must spawn in a different lane from Zongzi.
      let laneIsFree = i !== lane;

      // Avoid placing two dogs in the same lane.
      for (let j = 0; j < roadObjects.length; j++) {
        if (
          roadObjects[j].type === "dog" &&
          roadObjects[j].y === laneY[i]
        ) {
          laneIsFree = false;
        }
      }

      if (laneIsFree) {
        availableLanes.push(i);
      }
    }

    if (availableLanes.length > 0) {
      randomLane = random(availableLanes);
      roadObjects.push(new RoadObject(type, randomLane));
    }
  } else {
    roadObjects.push(new RoadObject(type, randomLane));
  }
}

//ROAD OBJECT CLASS

class RoadObject {
  constructor(type, laneNumber) {
    this.type = type;
    this.y = laneY[laneNumber];
    this.createdAt = millis();

    if (this.type === "dog") {
      // Dogs stay still in another lane.
      this.x = 100;
      this.speed = 0;
    } else {
      // Doors and carrots move from right to left.
      this.x = 650;
      this.speed = 3;
    }
  }

  move() {
    this.x -= this.speed;
  }

  display() {
    imageMode(CENTER);

    if (this.type === "carrot") {
      image(carrotImg, this.x, this.y, 35, 35);
    } else if (this.type === "house") {
      image(doorImg, this.x, this.y, 55, 65);
    } else if (this.type === "dog") {
      image(dogImg, this.x, this.y, 65, 55);
    }
  }
}

// SCENE 3 

function drawEnding() {
  background(255, 235, 210);

  noStroke();
  fill(40);
  textAlign(CENTER, CENTER);
  textSize(30);

  if (ending === 1) {
    text("Wrong Home!", 300, 50);

    textSize(16);
    text("Zongzi went into the wrong house!", 300, 90);
  } else if (ending === 2) {
    text("Dog Fight!", 300, 50);

    textSize(16);
    text("Zongzi bumped into another dog!", 300, 90);
  } else if (ending === 3) {
    text("You Won!", 300, 50);

    textSize(16);
    text("Zongzi found his way home!", 300, 90);
  }

  drawZongzi(245, 150, false);
  imageMode(CENTER);

  if (ending === 1) {
    image(doorImg, 365, 150, 65, 80);
  } else if (ending === 2) {
    image(dogImg, 365, 150, 80, 65);
  } else if (ending === 3) {
    image(house, 365, 150, 100, 90);
  }

  fill(40);
  textAlign(CENTER, CENTER);
  textSize(20);
  text("Carrots collected: " + carrots, 300, 215);

  // Win with more than 20 carrots to receive the chef award.
  if (ending === 3 && carrots > 20) {
    image(chef, 300, 255, 55, 55);

    textSize(14);
    text("Wow! So many carrots!", 300, 293);
    text("You are hired Zongzi's personal chef!", 300, 315);
  }

  drawButton(220, 340, 160, 45, "PLAY AGAIN");
}
//BUTTONS 

function drawButton(x, y, w, h, label) {
  noStroke();
  fill(255, 192, 203);
  rect(x, y, w, h, 10);

  fill(30);
  textAlign(CENTER, CENTER);
  textSize(20);
  text(label, x + w / 2, y + h / 2);
}

// KEYPRESSED

function keyPressed() {
  // Prevent arrow keys from scrolling the page.
  if (key === "ArrowUp" || key === "ArrowDown") {
    return false;
  }
}

// MOUSE PRESSED

function mousePressed() {
  if (loadedFiles < totalFiles) {
    return;
  }

  if (scene === 1) {
    // Accessory selection
    for (let i = 0; i < accessories.length; i++) {
      if (
        mouseX > accessoryX[i] - 25 &&
        mouseX < accessoryX[i] + 25 &&
        mouseY > 230 &&
        mouseY < 280
      ) {
        outfit = i;
      }
    }

    // Start button
    if (
      mouseX > 240 &&
      mouseX < 360 &&
      mouseY > 325 &&
      mouseY < 370
    ) {
      resetGame();
      scene = 2;
    }
  } else if (scene === 3) {
    // Play Again button
    if (
  mouseX > 220 &&
  mouseX < 380 &&
  mouseY > 340 &&
  mouseY < 385
) {
  scene = 1;
  outfit = 0;
}

  }
}

// RESET 

function resetGame() {
  carrots = 0;
  lane = 1;
  ending = 0;
  roadObjects = [];
  canMove = true;
  gameFrames = 0;
  startTime = millis();
}