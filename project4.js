const center = 200;

// Color palette
const TAN = [201, 152, 121];
const BROWN = [171, 125, 96];
const GREY = [217, 217, 217];
const PINK = [242, 208, 212];
const SOLE = [244, 235, 213];
const RED = [219, 66, 98];

function setup() {
	let canvas = createCanvas(400, 600);
	canvas.parent('sketch');
	angleMode(DEGREES);
}

function draw() {
	background(244, 240, 230);

	// Draw legs, body, then head
	legsBoots(380, RED);
	torsoBunny(205, PINK);
	headBasket(10);

}

function headBasket(y) {
	push();
	translate(center, y);

	// Handle
	noFill();
	stroke(TAN);
	strokeWeight(9);
	strokeCap(ROUND);
	arc(0, 120, 180, 230, 180, 360);

	// Basket
	noStroke();
	fill(TAN);
	arc(0, 120, 190, 170, 0, 180, CHORD);

	// Basket stripes
	noFill();
	stroke(BROWN);
	strokeWeight(6);
	arc(-7, 130, 100, 140, 90, 180);
	arc(-3, 130, 55, 140, 90, 180);
	arc(12, 130, 50, 140, 0, 90);
	arc(22, 130, 85, 140, 0, 90);

	// Rim
	noStroke();
	fill(BROWN);
	ellipse(0, 120, 185, 45);
	fill(TAN);
	ellipse(0, 120, 170, 30);

	// Eyes
	fill(255);
	rotEgg(-29, 106, 43, 64, -8);
	rotEgg(24, 118, 42, 63, 30);

	fill(243, 216, 128);
	circle(-29, 110, 30);
	circle(22, 124, 30);

	// Collar
	fill(210, 229, 243);
	rotEgg(-60, 200, 35, 25, 45);

	fill(235, 184, 191);
	rotEgg(-40, 200, 30, 40, -20);

	fill(234, 201, 122);
	rotEgg(-17, 210, 40, 30, -25);

	fill(185, 215, 238);
	rotEgg(37, 206, 40, 35, -40);

	fill(242, 208, 212);
	rotEgg(60, 210, 40, 30, -40);

	fill(198, 224, 170);
	rotEgg(15, 205, 40, 30, 45);
	pop();
}

function torsoBunny(y, bellyColor) {
	push();
	translate(center, y);

	// Arms
	noStroke();
	fill(GREY);
	arc(0, 190, 215, 380, 180, 360, CHORD);

	// Paws
	paw(-115, 190);
	paw(-100, 215);
	paw(-70, 200);
	paw(115, 190);
	paw(100, 215);
	paw(70, 200);

	// Bracelets
	stroke('black');
	strokeWeight(13);
	strokeCap(SQUARE);
	line(-98, 127, -58, 135);
	line(51, 147, 100, 132);

	noStroke();
	fill(GREY);
	circle(-93, 128, 8);
	circle(-81, 131, 8);
	circle(-68, 134, 8);
	circle(72, 141, 8);
	circle(85, 137, 8);
	circle(98, 133, 8);

	// Body
	stroke(196, 196, 196);
	strokeWeight(4);
	fill(GREY);
	ellipse(0, 123, 138, 241);

	// Belly
	noStroke();
	fill(bellyColor);
	ellipse(0, 123, 92, 154);
	pop();
}

function legsBoots(y, bootColor) {
	push();
	translate(center, y);

	stroke('black');
	strokeWeight(3);

	// Legs
	fill(224, 205, 190);
	rect(-71, 0, 35, 128);
	rect(36, 0, 36, 128);

	// Boots
	boot(-87, -131, 110, -97, bootColor);
	boot(21, 21, 109, 97, bootColor);
	pop();
}

//https://p5js.org/reference/p5/rotate/
function rotEgg(x, y, w, h, deg) {
	push();
	translate(x, y);
	rotate(deg);
	ellipse(0, 0, w, h);
	pop();
}

function paw(x, y) {
	noStroke();
	fill(GREY);
	circle(x, y, 45);

	fill(196, 196, 196);
	circle(x, y, 15);
}

function boot(blockX, soleX, soleW, toeX, bootColor) {
	fill(SOLE);
	rect(soleX, 192, soleW, 17);

	fill(bootColor);
	rect(blockX, 128, 66, 64);
	ellipse(toeX, 170, 88, 44);
}