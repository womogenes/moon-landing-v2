let canvas;

window.setup = () => {
  canvas = createCanvas(window.innerWidth, window.innerHeight);
};
window.onresize = () => {
  resizeCanvas(window.innerWidth, window.innerHeight);
};

// moon
const MOON_RADIUS = 500;
const MOON_MU = 1e7;
const PLAYER_MASS = 1;
const PLAYER_SIZE = 5;
let CAMERA_SCALE = 10;

// thruster params
const A_THRUST = 10;

let playerX = 550;
let playerY = 0;
let playerVX = 0;
let playerVY = 140;

// player trail
let playerPosHist = [];

window.draw = () => {
	const dt = 0.016;

  background(24);
	noStroke();

	translate(width/2, height/2);

	CAMERA_SCALE = Math.sin(frameCount * 0.05) * 2;
	scale(CAMERA_SCALE);

  // player
	fill(250);
	rect(-PLAYER_SIZE/2, -PLAYER_SIZE/2, PLAYER_SIZE, PLAYER_SIZE);

	// player history
	for (let i = 0; i < playerPosHist.length - 1; i++) { //} i >= 0; i--) {
		push();
		translate(playerPosHist[i][0] - playerX, playerPosHist[i][1] - playerY);
		
		let opacity = 1 - Math.pow(0.99, i);
		fill(250, 250, 250, 250 * opacity);
		rect(
			-PLAYER_SIZE/2 * opacity,
			-PLAYER_SIZE/2 * opacity,
			PLAYER_SIZE * opacity,
			PLAYER_SIZE * opacity
		);
		pop();
	}
	playerPosHist.push([playerX, playerY]);
	playerPosHist.splice(0, playerPosHist.length - 100);
	
  // moon at the origin
	push();
	translate(-playerX, -playerY);
  fill(250);
  ellipse(0, 0, MOON_RADIUS*2);
	pop();

	// gravity
	// a = G * m / r^2
	const r = Math.sqrt(playerX**2 + playerY**2);
	const a = MOON_MU / (r**2 + 1e-6);
	const ax = -a * playerX / r;
	const ay = -a * playerY / r;

	// move player
	playerX += playerVX * dt;
	playerY += playerVY * dt;

	playerVX += ax * dt;
	playerVY += ay * dt;

	// hard-coded conservation of energy
	// let gpe = -MOON_MU * PLAYER_MASS / r;
	// let ke = (1/2) * PLAYER_MASS * (playerVX**2 + playerVY**2);
	// let total_e = gpe + ke;


	// cap player to moon surface
	// TEMPORARY HACK
	const minPlayerRad = MOON_RADIUS + PLAYER_SIZE / 2;
	if (r <= minPlayerRad) {
		playerX = playerX * minPlayerRad / r;
		playerY = playerY * minPlayerRad / r;
		playerVX = 0;
		playerVY = 0;
	}
};
