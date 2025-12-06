let player;
let particleSystem;
function setup() {
  createCanvas(400, 400);

  player = new Player();
  particleSystem = new ParticleSystem();

}

function draw() {
  background(220);
  particleSystem.run(); 
  player.update();
  player.display();
}
