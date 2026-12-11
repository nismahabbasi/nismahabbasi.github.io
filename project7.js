
// GLOBALS

//assets
let allImages = [];

// sound
let knockSound;

// Scene number
let scene = 1;

let instructionsVisible = true;

let player;

// Family members
let familyCount = 0;

let familyEmojis = ["👴🏼", "🧑🏻", "🧔🏻‍♂️", "🧕🏼"];

//rooms
let rooms = [];

// Kitchen food
let foods = [];
let totalFood = 5;

// Drawing room heart
let heartGrowing = 0;
let heartSize = 60;

// player class
class Player {

	constructor(x, y) {

		this.x = x;
		this.y = y;
	}

	// Move character
	move() {

		if (keyIsDown(LEFT_ARROW)) {
			this.x = this.x - 3;

			if (scene == 1) {
				instructionsVisible = false;
			}
		}

		if (keyIsDown(RIGHT_ARROW)) {
			this.x = this.x + 3;

			if (scene == 1) {
				instructionsVisible = false;
			}
		}

		if (keyIsDown(UP_ARROW)) {
			this.y = this.y - 3;

			if (scene == 1) {
				instructionsVisible = false;
			}
		}

		if (keyIsDown(DOWN_ARROW)) {
			this.y = this.y + 3;

			if (scene == 1) {
				instructionsVisible = false;
			}
		}

		// Keep characters inside canvas
		if (this.x < 20) {
			this.x = 20;
		}

		if (this.x > 380) {
			this.x = 380;
		}

		if (this.y < 20) {
			this.y = 20;
		}

		if (this.y > 580) {
			this.y = 580;
		}
	}

	// Draw character
	draw() {

		fill(0);
		noStroke();

		ellipse(this.x, this.y, 40, 40);
	}
}

class Food {

	constructor(x, y, trolleyX, trolleyY, image) {

		this.x = x;
		this.y = y;

		this.trolleyX = trolleyX;
		this.trolleyY = trolleyY;

		this.image = image;

		this.collected = false;
	}

	// Draw food
	draw() {

		if (this.collected == false) {
			image(this.image,
				this.x - 17,
				this.y - 17,
				35, 35);
		} else {
			image(this.image,
				this.trolleyX - 17,
				this.trolleyY - 17,
				35, 35);
		}
	}

	// Collect food
	collect(playerX, playerY) {

		if (this.collected == false) {

			if (dist(playerX, playerY,
					this.x, this.y) < 45) {

				this.collected = true;
			}
		}
	}
}

// PRELOAD

function preload() {

	// scene images
	allImages.push(loadImage('assets/upstairs.png'));
	allImages.push(loadImage('assets/kitchen.png'));
	allImages.push(loadImage('assets/drawingRoom.png'));
	allImages.push(loadImage('assets/actualdrawingroom.jpg'));

	// food images
	allImages.push(loadImage('assets/chaat.png'));
	allImages.push(loadImage('assets/samosas.png'));
	allImages.push(loadImage('assets/fruitchaat.png'));
	allImages.push(loadImage('assets/chai.png'));
	allImages.push(loadImage('assets/pakoras.png'));

	//knockSound = loadSound('assets/knock.mp3');
}

// SETUP

function setup() {

	let canvas = createCanvas(400, 600);
	canvas.parent('sketch');

	// Create player

	player = new Player(150, 310);

	// Create rooms
	rooms = [{
			x1: 0,
			x2: 25,
			y1: 445,
			y2: 556,
			visited: false
		},
		{
			x1: 252,
			x2: 281,
			y1: 445,
			y2: 556,
			visited: false
		},
		{
			x1: 0,
			x2: 25,
			y1: 189,
			y2: 300,
			visited: false
		},
		{
			x1: 18,
			x2: 129,
			y1: 0,
			y2: 25,
			visited: false
		}
	];

	// Create food objects

	foods.push(new Food(40, 285, 165, 450, allImages[4]));
	foods.push(new Food(95, 285, 195, 475, allImages[5]));
	foods.push(new Food(130, 330, 245, 425, allImages[6]));
	foods.push(new Food(25, 475, 275, 445, allImages[7]));
	foods.push(new Food(35, 520, 300, 455, allImages[8]));

}

// DRAW

function draw() {

	// scene 1 - upstairs
	if (scene == 1) {

		background(245);

		//upstairs picture here
		image(allImages[0], 0, 0, 400, 600);

		// Move player
		player.move();

		//draw characters
		drawCharacters();

		// Instructions
		drawInstructions();

		//Go downstairs after visiting all rooms

		let allRoomsVisited = true;

		for (let room = 0; room < rooms.length; room++) {

			if (rooms[room].visited == false) {

				allRoomsVisited = false;
			}
		}

		if (allRoomsVisited == true) {

			if (player.x < 95 && player.y > 550) {

				scene = 2;

				//starting kitchen position
				player.x = 100;
				player.y = 550;

				// Show new scene instructions
				instructionsVisible = true;
			}
		}
	}

	//scene 2 - kitchen
	else if (scene == 2) {

		background(245);
		image(allImages[1], 0, 0, 400, 600);

		// Character movement
		player.move();

		// Draw food
		for (let item = 0; item < foods.length; item++) {

			foods[item].draw();
		}

		// Draw characters
		drawCharacters();

		// Instructions
		drawInstructions();

		// Check if all food has been collected

		let foodCollected = 0;

		for (let item = 0; item < foods.length; item++) {

			if (foods[item].collected == true) {

				foodCollected++;
			}
		}

		// Go outside through the bottom-left door
		// Only after all food is collected

		if (foodCollected == totalFood) {

			if (player.x > 38 &&
				player.x < 163 &&
				player.y > 560) {

				scene = 3;

				// Show new scene instructions
				instructionsVisible = true;
			}
		}
	}

	// scene 3 - drawing room
	else if (scene == 3) {

		background(245);
		image(allImages[2], 0, 0, 400, 600);

		// Growing heart
		textAlign(CENTER, CENTER);
		textSize(heartSize);
		fill(235, 90, 120);
		noStroke();

		text("♥", 200, 300);

		// Instructions
		drawInstructions();
	}

	//scene 4 kinda - actual drawing room picture to end <3
	else if (scene == 4) {

		background(245);

		//actual drawing room
		image(allImages[3], 0, 0, 400, 600);

		// Restart instructions
		fill(245, 235, 220);
		noStroke();
		rect(100, 530, 200, 45, 10);

		fill(73, 59, 48);
		textAlign(CENTER, CENTER);
		textSize(14);
		text("Press R to play again", 200, 552);
	}
}

// EVENT

function keyPressed() {

	//upstairs interactions
	if (scene == 1 && key == " ") {

		let knocked = false;

		// Check all rooms

		for (let room = 0; room < rooms.length; room++) {

			if (checkPlayer(rooms[room], player.x, player.y)) {

				if (rooms[room].visited == false) {

					knocked = true;

					rooms[room].visited = true;
					familyCount = familyCount + 1;
				}
			}
		}

		// Play knock sound
		if (knocked == true) {
			knockSound.play();
		}
	}

	//kitchen food interactions
	else if (scene == 2 && key == " ") {

		instructionsVisible = false;

		// Check if player is near food
		for (let item = 0; item < foods.length; item++) {

			foods[item].collect(player.x, player.y);
		}
	}

	// heart growing in drawing room
	else if (scene == 3 && key == " ") {

		instructionsVisible = false;

		// Grow heart up to six times
		if (heartGrowing < 6) {

			heartGrowing = heartGrowing + 1;

			heartSize = heartSize + 60;
		}

		// Show actual drawing room after sixth press
		if (heartGrowing == 6) {

			scene = 4;
		}
	}

	// Restart game
	if (scene == 4 && (key == "r" || key == "R")) {

		scene = 1;

		// Reset player position
		player.x = 150;
		player.y = 310;

		// Reset family members
		familyCount = 0;

		// Reset rooms
		for (let room = 0; room < rooms.length; room++) {
			rooms[room].visited = false;
		}

		// Reset food
		for (let item = 0; item < foods.length; item++) {
			foods[item].collected = false;
		}

		// Reset heart
		heartGrowing = 0;
		heartSize = 60;

		// Show instructions again
		instructionsVisible = true;
	}

	// Prevent page from scrolling
	return false;
}

// CUSTOM

// Draw instruction boxes

function drawInstructions() {

	if (instructionsVisible == true) {

		// Instruction box style
		fill(245, 235, 220);
		stroke(128, 105, 79);
		strokeWeight(2);

		// Upstairs and kitchen instruction box
		if (scene == 1 || scene == 2) {
			rect(20, 20, 360, 125, 12);
		}

		// Drawing room instruction box
		else if (scene == 3) {
			rect(20, 20, 360, 175, 12);
		}

		noStroke();
		fill(73, 59, 48);
		textAlign(CENTER);

		// Upstairs instructions
		if (scene == 1) {

			textStyle(BOLD);
			textSize(15);
			text("Gather everyone from Rooms 1 to 4 so we can break fast!",
				35, 35, 330, 40);

			textStyle(NORMAL);
			textSize(12);
			text("Press the arrow keys to move, SPACEBAR to knock.",
				35, 88, 330, 20);

			text("Once you have everyone, head downstairs.",
				35, 112, 330, 20);
		}

		// Kitchen instructions
		else if (scene == 2) {

			textStyle(BOLD);
			textSize(15);
			text("Help move the food to the trolleys so the dining table can be set!",
				35, 35, 330, 45);

			textStyle(NORMAL);
			textSize(12);
			text("Press SPACEBAR near the food to transport it.",
				35, 90, 330, 20);

			text("Once all 5 dishes are on the trolley, exit from the door you entered from (bottom left).",
				35, 112, 330, 30);
		}

		// Drawing room instructions
		else if (scene == 3) {

			textStyle(BOLD);
			textSize(14);
			text("In Ramadan, everyone gathers at the dining table to break their fast together once the call to prayer has been made at sundown.",
				35, 35, 330, 65);

			textStyle(NORMAL);
			textSize(12);
			text("Eating together fosters love and a sense of belonging.",
				35, 112, 330, 25);

			text("Keep pressing SPACEBAR to watch the love grow.",
				35, 155, 330, 20);
		}
	}
}

// Check if player is near room
function checkPlayer(room, playerX, playerY) {

	if (playerX + 20 > room.x1 &&
		playerX - 53 < room.x2 &&
		playerY + 20 > room.y1 &&
		playerY - 20 < room.y2) {

		return true;
	}

	return false;
}

// Draw characters and family members

function drawCharacters() {

	// family members
	// Only show family emojis upstairs
	if (scene == 1) {

		textSize(20);
		textAlign(CENTER);

		for (let family = 0; family < familyCount; family++) {

			text(familyEmojis[family],
				player.x - 52 - (family * 20),
				player.y + 35);
		}

		// ibrahim
		// Only show Ibrahim upstairs

		fill(0);
		noStroke();

		ellipse(player.x - 40, player.y, 25, 25);
	}

	// ME
	// Show me in both upstairs and kitchen scenes

	player.draw();
}
