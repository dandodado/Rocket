class Particle {
  constructor(x, y, vel) {
    this.pos = createVector(x, y);
    this.vel = vel.copy();
    this.acc = createVector(0, 0);
    this.lifespan = 255;
    this.decay = random(5, 10);
    this.size = random(4, 10);
    this.col = color(255, random(50, 200), 0);
  }

  update() {
    this.vel.add(this.acc);
    this.pos.add(this.vel);
    this.lifespan -= this.decay;
  }

  isDead() {
    return this.lifespan <= 0;
  }

  display() {
    push();
    translate(this.pos.x, this.pos.y);
    fill(red(this.col), green(this.col), blue(this.col), this.lifespan);
    rect(0, 0, this.size, this.size);
    pop();
  }
}