class Player {
  constructor() {
    this.pos = createVector(width / 2, height / 2);
    this.vel = createVector(0, 0);
    this.acc = createVector(0, 0);
    this.size = 40;
    this.gravity = 0.4;
    this.moveForce = 0.8;
    this.friction = 0.96;
  }
  applyForce(force) {
    this.acc.add(force);
  }
  display() {
    push();
    translate(this.pos.x, this.pos.y);
    fill(0, 255, 200);
    stroke(255);
    strokeWeight(2);
    rect(0, 0, this.size, this.size, 5);

    noStroke();
    fill(255, 100);
    rect(0, 0, this.size * 0.5, this.size * 0.5, 2);
    pop();
  }
}