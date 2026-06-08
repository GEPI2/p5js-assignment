let faceY = 200;
let bodyY = 300;
let nameY = 380;
let blinkH = 25;
let jump = 0;
let armLift = 0;
let crownLift = 0;
let smileH = 30;
let pupilOffsetX = 0;
let pupilOffsetY = 0;
let saved = false;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);

  if (frameCount % 90 > 82) {
    blinkH = 4;
  } else {
    blinkH = 25;
  }

  pupilOffsetX = (mouseX - 300) / 40;
  pupilOffsetY = (mouseY - 200) / 60;

  if (pupilOffsetX > 6) pupilOffsetX = 6;
  if (pupilOffsetX < -6) pupilOffsetX = -6;
  if (pupilOffsetY > 4) pupilOffsetY = 4;
  if (pupilOffsetY < -4) pupilOffsetY = -4;

  if (keyIsPressed) {
    jump = -12;
    armLift = 18;
    crownLift = -10;
  } else {
    jump = 0;
    armLift = 0;
    crownLift = 0;
  }

  if (mouseIsPressed) {
    smileH = 45;
  } else {
    smileH = 30;
  }

  if (keyIsPressed && (key == 'g' || key == 'G') && saved == false) {
    saveGif("bae_character", 5);
    saved = true;
  }
  if (!keyIsPressed) {
    saved = false;
  }

  // 팔
  stroke(0);
  strokeWeight(8);
  line(240, 320 + jump, 210, 350 - armLift + jump);
  line(360, 320 + jump, 390, 350 - armLift + jump);

  // 몸
  fill(100, 150, 200);
  strokeWeight(1);
  rect(240, bodyY + jump, 120, 100);

  // 귀
  fill(255, 220, 180);
  stroke(0);
  ellipse(200, 210 + jump, 30, 50);
  ellipse(400, 210 + jump, 30, 50);

  // 얼굴
  fill(255, 220, 180);
  ellipse(300, faceY + jump, 200, 240);

  // 머리
  fill(50, 30, 20);
  arc(300, 150 + jump, 220, 200, PI, TWO_PI);

  // 눈
  fill(255);
  ellipse(260, 190 + jump, 40, blinkH);
  ellipse(340, 190 + jump, 40, blinkH);

  fill(0);
  if (blinkH > 10) {
    ellipse(260 + pupilOffsetX, 190 + pupilOffsetY + jump, 10, 10);
    ellipse(340 + pupilOffsetX, 190 + pupilOffsetY + jump, 10, 10);
  }

  // 눈썹
  strokeWeight(3);
  line(240, 170 + jump, 280, 175 + jump);
  line(320, 175 + jump, 360, 170 + jump);

  // 코
  strokeWeight(2);
  line(300, 200 + jump, 300, 240 + jump);

  // 입
  noFill();
  arc(300, 260 + jump, 60, smileH, 0, PI);

  if (mouseIsPressed) {
    noStroke();
    fill(255, 150, 150);
    ellipse(235, 235 + jump, 22, 12);
    ellipse(365, 235 + jump, 22, 12);
  }

  // 왕관
  fill(255, 215, 0);
  stroke(0);
  rect(240, 90 + jump + crownLift, 120, 30);

  triangle(240, 90 + jump + crownLift, 260, 50 + jump + crownLift, 280, 90 + jump + crownLift);
  triangle(280, 90 + jump + crownLift, 300, 50 + jump + crownLift, 320, 90 + jump + crownLift);
  triangle(320, 90 + jump + crownLift, 340, 50 + jump + crownLift, 360, 90 + jump + crownLift);

  fill(255, 0, 0);
  ellipse(270, 105 + jump + crownLift, 10, 10);
  ellipse(300, 105 + jump + crownLift, 10, 10);
  ellipse(330, 105 + jump + crownLift, 10, 10);

  // 텍스트
  fill(0);
  noStroke();
  textSize(16);
  textAlign(CENTER);
  text("배진혁", 300, nameY);
}
