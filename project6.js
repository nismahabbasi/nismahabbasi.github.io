/*
I reopened my link and got an error saying 'days'
is already a declared function. I'm fixing it in real time
in case you're on my file right now :( I'm confused because
the error didn't show up even once while I was making the sketch AAAAAAAA!

i had to ask chatgpt for help with debugging :( but its fine now
it explained that in some places, it was okay to use days but in other
places it was clashing with p5's declared days function
*/

function setup() {
	let canvas = createCanvas(950, 600);
	canvas.parent('sketch');
	noStroke();
	textFont("Helvetica");
}

function draw() {
	background(216, 196, 196);

	let dayNames = ["fri", "sat", "sun", "mon", "tue", "wed", "thurs"];

	let scarfColors = ["#5B5668", "#E9CED7", "#DDCDBF", "#8A817F", "#5B5668", "#302B3F", "#DF8249"];

	let topColors = ["#6D5F80", "#F1F1F1", "#F1F1F1", "#BD2145", "#C3D2E4", "#E9CED7", "#C88970"];

	let bottomColors = ["#7D9AB8", "#7D9AB8", "#F1F1F1", "#4D6DB2", "#BBA994", "#7D9AB8", "#4D6DB2"];

	let shoeColors = ["#F1F1F1", "#F1F1F1", "#DDCDBF", "#F1F1F1", "#F1F1F1", "#F1F1F1", "#DDCDBF"];

	let scarfShades = ["Dark", "Light", "Medium", "Medium", "Dark", "Medium", "Medium"];

	let topShades = ["Dark", "Light", "Light", "Dark", "Light", "Medium", "Medium"];

	let bottomShades = ["Medium", "Medium", "Light", "Dark", "Medium", "Medium", "Dark"];

	let shoeShades = ["Light", "Light", "Medium", "Light", "Light", "Light", "Medium"];

	// horizontal outfit positions
	let xPositions = [65, 195, 325, 455, 585, 715, 845];

	// vertical outfit position
	let y = 245;

	// outfit hover
	let hoveredDays = -1;

	// Draw the seven outfits
	for (let days = 0; days < 7; days++) {

		// Reveal each outfit one after another
		if (frameCount > days * 30) {

			let x = xPositions[days];

			// hover over outfit shapes
			let hoverScarf = dist(mouseX, mouseY, x, y) < 27.5;

			let hoverTop = mouseX > x - 35 && mouseX < x + 40 &&
				mouseY > y + 20 && mouseY < y + 75;

			let hoverBottom = mouseX > x + 5 && mouseX < x + 60 &&
				mouseY > y + 55 && mouseY < y + 130;

			let hoverShoes = mouseX > x - 5 && mouseX < x + 45 &&
				mouseY > y + 110 && mouseY < y + 150;

			if (hoverScarf || hoverTop || hoverBottom || hoverShoes) {
				hoveredDays = days;
			}

			// tops
			fill(topColors[days]);
			rect(x - 35, y + 20, 75, 55);

			// bottoms
			fill(bottomColors[days]);
			rect(x + 5, y + 55, 55, 75);

			// shoes
			fill(shoeColors[days]);
			rect(x - 5, y + 110, 50, 40);

			// scarf
			fill(scarfColors[days]);
			ellipse(x + 5, y, 55, 55);
		}
	}

	// hover for info panel
	if (hoveredDays != -1) {

		let selectedDay = hoveredDays;

		// Information panel
		// https://editor.p5js.org/xinxin/sketches/kie0u6wTy

		fill(250, 248, 245, 120);
		rect(20, 20, 235, 155, 8);

		// day name
		fill(61, 84, 103);
		textAlign(LEFT, TOP);
		textSize(20);
		text(dayNames[selectedDay].toUpperCase(), 35, 32);

		// categories
		textSize(17);
		text("Scarf • " + scarfShades[selectedDay] +
			"\nTop • " + topShades[selectedDay] +
			"\nBottom • " + bottomShades[selectedDay] +
			"\nShoes • " + shoeShades[selectedDay], 35, 65);
	}
}