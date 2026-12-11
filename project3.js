
function Light() {
  noStroke();

  fill(255, 255, 240, 100);
  ellipse(300, 0, 400, 140);

  fill(255, 255, 240, 100);
  ellipse(300, 0, 360, 120);

  fill(255, 255, 240, 160);
  ellipse(300, 0, 320, 80);

  fill(255, 255, 240, 220);
  ellipse(300, 0, 280, 40);

  fill(255, 255, 255, 255);
  ellipse(300, 0, 240, 40);
}

function SideWalls() {
  noStroke();

  fill(175, 175, 180);
  quad(0, 0, 140, 90, 140, 560, 0, 600);

  fill(165, 165, 170);
  quad(600, 0, 460, 90, 460, 560, 600, 600);

  stroke(140, 140, 145);
  strokeWeight(2);
  line(70, 46, 70, 580);
  line(530, 46, 530, 580);

  noStroke();
}

function HandRails() {
  stroke('silver');
  strokeWeight(8);
  strokeCap(ROUND);

  // Left
  line(20, 425, 125, 400);

  // Right
  line(580, 425, 490, 400);

  noStroke();
}

function BackWallAndDoors() {
  noStroke();

  fill(190, 190, 195);
  rect(140, 90, 320, 470);

  fill(150, 150, 155);
  rect(160, 90, 280, 470);

  fill(205, 205, 210);
  rect(170, 100, 260, 460);

  stroke(60, 60, 65);
  strokeWeight(2);
  line(300, 100, 300, 560);

  noStroke();
}

// SETUP

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent('sketch');
}

// DRAW

function draw() {
  background('lightgrey');

  Light();
  SideWalls();
  HandRails();
  BackWallAndDoors();
  ButtonPanel();
}

// BUTTON PANEL

function ButtonPanel() {

  let Button = floor(frameCount / 30) % 23;
  let ColumnB = Button - 10;

  let panelX = 500;
  let panelWidth = 90;
  let panelBottomY = 470;
  let panelTopY = 160;

  noStroke();
  fill(70, 70, 75);

  rectMode(CENTER);
  rect(panelX, (panelTopY + panelBottomY) / 2, panelWidth, panelBottomY - panelTopY + 40, 6);
  rectMode(CORNER);

  let columnA = panelX - 20;
  let columnB = panelX + 20;

  textAlign(CENTER, CENTER);
  textSize(10);

  // COLUMN A

  strokeWeight(1);

  if (Button <= 0) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 470, 18);
  fill(30, 30, 30);
  text("9", columnA, 470);

  if (Button <= 1) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 444, 18);
  fill(30, 30, 30);
  text("8", columnA, 444);

  if (Button <= 2) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 418, 18);
  fill(30, 30, 30);
  text("7", columnA, 418);

  if (Button <= 3) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 392, 18);
  fill(30, 30, 30);
  text("6", columnA, 392);

  if (Button <= 4) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 366, 18);
  fill(30, 30, 30);
  text("5", columnA, 366);

  if (Button <= 5) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 340, 18);
  fill(30, 30, 30);
  text("4", columnA, 340);

  if (Button <= 6) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 314, 18);
  fill(30, 30, 30);
  text("3", columnA, 314);

  if (Button <= 7) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 288, 18);
  fill(30, 30, 30);
  text("2", columnA, 288);

  if (Button <= 8) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 262, 18);
  fill(30, 30, 30);
  text("1", columnA, 262);

  if (Button <= 9) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnA, 236, 18);
  fill(30, 30, 30);
  text("L", columnA, 236);

  // COLUMN B

  if (ColumnB >= 0 && ColumnB <= 0) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 470, 18);
  fill(30, 30, 30);
  text("1", columnB, 470);

  if (ColumnB >= 0 && ColumnB <= 1) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 444, 18);
  fill(30, 30, 30);
  text("2", columnB, 444);

  if (ColumnB >= 0 && ColumnB <= 2) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 418, 18);
  fill(30, 30, 30);
  text("3", columnB, 418);

  if (ColumnB >= 0 && ColumnB <= 3) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 392, 18);
  fill(30, 30, 30);
  text("4", columnB, 392);

  if (ColumnB >= 0 && ColumnB <= 4) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 366, 18);
  fill(30, 30, 30);
  text("5", columnB, 366);

  if (ColumnB >= 0 && ColumnB <= 5) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 340, 18);
  fill(30, 30, 30);
  text("6", columnB, 340);

  if (ColumnB >= 0 && ColumnB <= 6) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 314, 18);
  fill(30, 30, 30);
  text("7", columnB, 314);

  if (ColumnB >= 0 && ColumnB <= 7) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 288, 18);
  fill(30, 30, 30);
  text("8", columnB, 288);

  if (ColumnB >= 0 && ColumnB <= 8) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 262, 18);
  fill(30, 30, 30);
  text("9", columnB, 262);

  if (ColumnB >= 0 && ColumnB <= 9) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 236, 18);
  fill(30, 30, 30);
  text("10", columnB, 236);

  if (ColumnB >= 0 && ColumnB <= 10) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 210, 18);
  fill(30, 30, 30);
  text("11", columnB, 210);

  if (ColumnB >= 0 && ColumnB <= 11) {
    fill(255, 221, 0);
  } else {
    fill(230, 230, 230);
  }

  circle(columnB, 184, 18);
  fill(30, 30, 30);
  text("12", columnB, 184);
}
