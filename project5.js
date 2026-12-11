let gridSize = 30; // Size of each square
let zoom = true; // Controls zoom
let centerX = 300;
let centerY = 300;

function setup() {
	let canvas = createCanvas(600, 600);
	canvas.parent('sketch');
	rectMode(CENTER);
}

function draw() {

	if (zoom) {
		gridSize = gridSize + 0.5;
	} else {
		gridSize = gridSize - 0.5;
	}

	//when grid size falls below 20, zoom in, so gridSize < 20 true
	if (gridSize < 20) {
		zoom = true;
	} else if (gridSize > 80) {
	 	zoom = false;
	}

	//https://www.youtube.com/watch?v=UKxB2j4h7Ag
	//https://editor.p5js.org/xinxin/sketches/YHg2PwoU0
	noStroke();

	for (let col = -15; col <= 15; col++) {
	for (let row = -15; row <= 15; row++) {

	// Alternate the colors of the squares
	if ((col + row) % 2 == 0) {
		fill('darkblue')
	} else {
		fill('white')
	}

	rect(centerX + col * gridSize, centerY + row * gridSize,
		  gridSize,	gridSize);
		}
	}

	//map parameters are map(value, inputMin, inputMax, outputMin, outputMax) thank u ferril
	let circleSize = map(gridSize, 20, 80, 150, 120);

	fill(238, 46, 49);
	circle(centerX, centerY, circleSize);
}