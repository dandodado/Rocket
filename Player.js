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
  handleInput() {
    let inputVector = createVector(0, 0);
    let isMoving = false;

    if (keyIsDown(LEFT_ARROW)) {
      inputVector.x -= 1;
      isMoving = true;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      inputVector.x += 1;
      isMoving = true;
    }
    if (keyIsDown(UP_ARROW)) {
      inputVector.y -= 1;
      isMoving = true;
    }
    if (keyIsDown(DOWN_ARROW)) {
      inputVector.y += 1;
      isMoving = true;
    }

    if (isMoving) {
      inputVector.normalize();
      inputVector.mult(this.moveForce);
      this.applyForce(inputVector);

      // ✅ 파티클 생성은 시스템에게 "요청"
      particleSystem.emit(this.pos.copy(), inputVector.copy());
    }
  }

  update() {
    this.handleInput();
    this.applyForce(createVector(0, this.gravity));

    this.vel.add(this.acc);
    this.vel.mult(this.friction);
    this.pos.add(this.vel);
    this.acc.mult(0);

    // 바닥
    if (this.pos.y > height - this.size / 2) {
      this.pos.y = height - this.size / 2;
      this.vel.y *= -0.3;
    }

    // 천장
    if (this.pos.y < this.size / 2) {
      this.pos.y = this.size / 2;
      this.vel.y *= -0.3;
    }

    // 좌우 래핑
    if (this.pos.x > width + this.size / 2) {
      this.pos.x = -this.size / 2;
    } 
    else if (this.pos.x < -this.size / 2) {
      this.pos.x = width + this.size / 2;
    }
  }

  display() {
    push();
    translate(this.pos.x, this.pos.y);
    fill(0, 255, 200);
    stroke(255);
    strokeWeight(2);
    rectMode(CENTER);
    rect(0, 0, this.size, this.size, 5);

    noStroke();
    fill(255, 100);
    rect(0, 0, this.size * 0.5, this.size * 0.5, 2);
    pop();
  }
}