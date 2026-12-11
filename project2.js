
let blushGreen = 180;

function drawSadFace() {
	noStroke()
	fill(190, 198, 235)
	circle(200, 200, 250)
}

function drawShyFace() {
	noStroke()
	fill(255, 245, 172)
	circle(200, 200, 250)
}

function setup() {
	let canvas = createCanvas(400, 400);
	canvas.parent("sketch");

	angleMode(DEGREES)
	textAlign(CENTER, CENTER)
	textSize(60)
}

function draw() {
	// Check if the mouse is inside the canvas
	let mouseInside = mouseX >= 0 && mouseX <= width &&
		mouseY >= 0 && mouseY <= height;

	let moodValue = constrain(mouseX / width, 0, 1);

	//bg (215 240 238)
	background(215, 240, 238, 40)

	//periwinkle-y starting color (190, 198, 235) ending color (255, 245, 172)

	if (moodValue < 0.5) {
		drawSadFace()
	} else {
		drawShyFace()
	}

	//blush 
	let blushOpacity = lerp(0, 255, moodValue)
	fill(240, blushGreen, 175, blushOpacity)
	ellipse(130, 190, 40, 20)
	ellipse(270, 190, 40, 20)

	//eyelids(??)
	fill(0)
	arc(160, 190, 60, 60, 180, 360, PIE)
	arc(250, 190, 60, 60, 180, 360, PIE)

	//pupil
	let xPupilleft = 140;
	let yPupilleft = 175;
	let xPupilright = 233;
	let yPupilright = 175;

	if (mouseInside) {
		xPupilleft = lerp(140, 177, moodValue);
		yPupilleft = lerp(175, 185, moodValue);
		xPupilright = lerp(233, 262, moodValue);
		yPupilright = lerp(175, 185, moodValue);
	}

	fill(255)
	circle(xPupilleft, yPupilleft, 23)
	circle(xPupilright, yPupilright, 23)

	//mouth flipping
	noFill()
	stroke(0)
	strokeWeight(2)
	if (moodValue < 0.5) {
		arc(210, 275, 50, 50, 200, 290, OPEN)
	} else {
		arc(200, 250, 60, 30, 10, 90, OPEN)
	}

	// MouseY love letter emoji :D
	noCursor()
	if (mouseInside) {
		text("💌", mouseX, mouseY)
	}
}

//blush!!
function mousePressed() {
	blushGreen = random(100, 240);
	//	print(mouseX + "," + mouseY) copied from demo lol
}
