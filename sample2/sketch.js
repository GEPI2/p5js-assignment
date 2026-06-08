function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(220);

  // 얼굴
  fill(255, 220, 180);
  stroke(0);
  ellipse(300, 200, 200, 240);

  // 머리
  fill(50, 30, 20);
  arc(300, 150, 220, 200, PI, TWO_PI);

  // 눈
  fill(255);
  ellipse(260, 190, 40, 25);
  ellipse(340, 190, 40, 25);

  fill(0);
  ellipse(260, 190, 10, 10);
  ellipse(340, 190, 10, 10);

  // 눈썹
  strokeWeight(3);
  line(240, 170, 280, 175);
  line(320, 175, 360, 170);

  // 코
  strokeWeight(2);
  line(300, 200, 300, 240);

  // 입
  noFill();
  arc(300, 260, 60, 30, 0, PI);

  // 귀
  fill(255, 220, 180);
  ellipse(200, 210, 30, 50);
  ellipse(400, 210, 30, 50);

  // 왕관
  fill(255, 215, 0);
  stroke(0);
  rect(240, 90, 120, 30);
  triangle(240, 90, 260, 50, 280, 90);
  triangle(280, 90, 300, 50, 320, 90);
  triangle(320, 90, 340, 50, 360, 90);

  // 보석
  fill(255, 0, 0);
  ellipse(270, 105, 10, 10);
  ellipse(300, 105, 10, 10);
  ellipse(330, 105, 10, 10);

  // 몸
  fill(100, 150, 200);
  rect(240, 300, 120, 100);

  // 텍스트
  fill(0);
  noStroke();
  textSize(16);
  textAlign(CENTER);
  text("배진혁", 300, 380);
}
