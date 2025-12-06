let player;
function setup() {
  createCanvas(400, 400);

  player = new Player();

}

function draw() {
  background(220);
  player.display();
}
