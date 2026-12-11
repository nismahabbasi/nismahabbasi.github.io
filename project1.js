function setup() {
  let canvas = createCanvas(750, 1000);
  canvas.parent("sketch");
  noLoop();
}

function draw() {
	push()
	background(161, 193, 228)
	
	push()
	
	
	//blendMode(SCREEN)
	
	fill(27, 41, 95)
	rect(0, 0, 750, 1000)
	pop()

	push()
	fill(255, 255, 255)
	noStroke()
	circle(25, 20, 1)
	circle(65, 60, 2)
	circle(100, 55, 1)
	circle(125, 95, 2)
	circle(160, 65, 1)
	pop()

	push()
	translate(100, 50)
	rotate(45)
	fill(255, 255, 255)
	noStroke()
	circle(25, 20, 1)
	circle(65, 60, 2)
	circle(100, 55, 1)
	circle(125, 95, 2)
	circle(160, 65, 1)
	pop()

	push()
	noStroke()
	translate(200, 0)
	fill(255, 255, 255)
	circle(25, 20, 1)
	circle(65, 60, 2)
	circle(100, 55, 1)
	circle(125, 95, 2)
	circle(160, 65, 1)
	pop()

	push()
	noStroke()
	translate(200, 85)
	rotate(45)
	fill(255, 255, 255)
	circle(25, 20, 1)
	circle(65, 60, 2)
	circle(100, 55, 1)
	circle(125, 95, 2)
	circle(160, 65, 1)
	pop()

	push()
	noStroke()
	translate(350, 0)
	fill(255, 255, 255)
	circle(25, 20, 1)
	circle(65, 60, 2)
	circle(100, 55, 1)
	circle(125, 95, 2)
	circle(160, 65, 1)
	pop()

	push()
	noStroke()
	translate(350, 95)
	rotate(45)
	fill(255, 255, 255)
	circle(25, 20, 1)
	circle(65, 60, 2)
	circle(100, 55, 1)
	circle(125, 95, 2)
	circle(160, 65, 1)
	pop()

	push()
	noStroke()
	translate(600, 0)
	fill(255, 255, 255)
	circle(25, 20, 1)
	circle(65, 60, 2)
	circle(100, 55, 1)
	circle(125, 95, 2)
	circle(160, 65, 1)
	pop()

	push()
	noStroke()
	circle(24, 250, 4)
	circle(585, 80, 4)
	circle(665, 185, 4)
	translate(600, 95)
	rotate(45)
	fill(255, 255, 255)
	circle(25, 20, 1)
	circle(65, 60, 2)
	circle(100, 55, 1)
	circle(125, 95, 2)
	circle(160, 65, 1)

	pop()
	
	push()
	
	//blendMode(SCREEN)
	
	fill(70, 83, 131)
	quad(375, 50, 375, 1000, (375-91), 1000, (375-83), 68)

	fill(50, 60, 98)
	quad(375, 50, 375, 1000, (375+91), 1000, (375+83), 68)
	pop()
	pop()

	push()
	stroke(3)
	line(375, 50, 375, 25)
	translate(375, 25)
	fill("red")
	circle(0, 0, 7)
	pop()
	
	//line 1
	line(290, 200, 375, 182)
	line(375, 182,460, 200)
	
	//line 2
	line(290, 350, 375, 282+50)
	line(375, 282+50,460, 300+50)
	
	//line 3
	line(290, 350+175, 375, 282+225)
	line(375, 282+225, 460, 525)

	//line 4
	line(290, 350+175+200, 375, 282+225+200)
	line(375, 282+225+200, 460, 525+200)

	//christmas tree line
	// 
	push()
	stroke(211, 175, 55)
	strokeWeight(2)
	line(375, 80, 345, 188)
	line(345, 188, 355, 185)
	line(355, 185, 325, 342)
	line(325, 342, 345, 338)
	line(345, 338, 315, 520)
	line(315, 520, 335, 515)
	line(335, 515, 295, 723)
	line(295, 723, 340, 715)
	line(340, 715, 340, 1000)
	pop()
	
	//christmas lights right side
	push()

	push()
	stroke(211, 175, 55)
	strokeWeight(2)
	line(375, 80, 345+60, 188)
	line(345+60, 188, 355+40, 185)
	line(355+40, 185, 325+100, 342)
	line(325+100, 342, 345+60, 338)
	line(345+60, 338, 315+120, 520)
	line(315+120, 520, 335+80, 515)
	line(335+80, 515, 295+160, 723)
	line(295+160, 723, 340+70, 715)
	line(340+70, 715, 340+70, 1000)
	pop()

	//trees
	push()
	push()
	
	//blendMode(HARD_LIGHT)
	
	fill(52, 65, 51)
	noStroke()
	circle(320, 950, 100)
	circle(360, 970, 100)
	circle(380, 970, 100)
	circle(380, 920, 100)
	circle(470, 910, 100)
	push()
	//translate(415, 920)
	//rect(0, 0, 335, 80)
	pop()
	circle(450, 980, 100)
	circle(540, 965, 100)
	circle(750, 1000, 150)
	circle(675, 945, 80)
	circle(630, 1020, 150)
	circle(545, 880, 100)
	circle(615, 920, 100)
	circle(710, 885, 120)
	pop()
	pop()

	//left side trees
	push()
	
	//blendMode(HARD_LIGHT)
	
	push()
	fill(52, 65, 51)
	noStroke()
	circle(45, 835, 70)
	push()
	rectMode(CENTER)
	fill(48, 48, 48)
	rect(20, 920, 10, 50)
	pop()
	circle(20, 875, 70)
	circle(95, 860, 70)
	circle(150, 805, 100)
	circle(215, 835, 70)
	circle(260, 875, 70)
	push()
	translate(45, 842)
	//fill(52, 65, 51)
	//rect(0, 0, 190, 50)
	pop()
	push()
	rectMode(CENTER)
	fill(48, 48, 48)
	rect(80, 950, 15, 50)
	pop()
	circle(75, 895, 70)
	push()
	rectMode(CENTER)
	fill(48, 48, 48)
	rect(135, 930, 10, 50)
	pop()
	circle(135, 885, 70)
	push()
	rectMode(CENTER)
	fill(48, 48, 48)
	rect(200, 960, 20, 50)
	pop()
	circle(200, 890, 100)
	//pop()
	
	pop()
	
	
}