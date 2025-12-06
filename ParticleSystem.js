class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  emit(position, inputDir) {
    for (let i = 0; i < 3; i++) {
      let dir = inputDir.copy().mult(-1);
      dir.rotate(random(-0.5, 0.5));
      dir.mult(random(2, 5));

      this.particles.push(new Particle(position.x, position.y, dir));
    }
  }

  run() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      p.update();
      p.display();

      if (p.isDead()) {
        this.particles.splice(i, 1);
      }
    }
  }
}