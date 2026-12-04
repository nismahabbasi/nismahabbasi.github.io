function setup(){
	// createCanvas(400,400)
	let cnv = createCanvas(windowWidth, windowHeight);
	cnv.parent('p5canvas')
}

function draw(){

	//background(237, 232, 229)

	noFill()
	stroke("white")
	ellipse(mouseX, mouseY, 20, 10)
}