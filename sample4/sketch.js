let saved = false;
let r;

function setup() {
  createCanvas(600, 400);
  colorMode(HSB, 360, 100, 100, 100);
  r = random(0, 30);
}

function draw() {
  let t = frameCount;
  let m = sin(t * 0.03) * 6;
  let s = 1 + sin(t * 0.04) * 0.08;

  let c1 = color(225 + r, 60, 15);
  let c2 = color(245 + r, 70, 22);
  let bg = lerpColor(c1, c2, (sin(t * 0.02) + 1) / 2);
  background(bg);

  stroke(215, 30, 35);
  strokeWeight(2);
  line(0, 200 + m, 600, 200 + m);
  line(300 - m, 0, 300 - m, 400);
  line(50, 50, 550, 350);
  line(550, 50, 50, 350);

  noStroke();

  fill((220 + r + t * 0.3) % 360, 75, 55);
  rect(40 + m, 40, 140, 90);
  rect(420 - m, 50, 130, 80);
  rect(220, 250 + m, 160, 100);
  rect(70, 260 - m, 90, 70);
  rect(455, 250 + m, 80, 95);

  fill((40 + r + t * 0.3) % 360, 90, 95);
  ellipse(120, 90, 90 * s, 90 * s);
  ellipse(480, 95, 60 * s, 60 * s);
  ellipse(310, 300, 110 * s, 110 * s);

  fill((5 + r + t * 0.3) % 360, 80, 95);
  triangle(210 + m, 70, 290 + m, 160, 150 + m, 170);
  triangle(390 - m, 140, 470 - m, 60, 520 - m, 170);
  triangle(200, 330 + m, 260, 220 + m, 330, 340 + m);

  fill((140 + r + t * 0.3) % 360, 80, 80);
  rect(250, 40 + m, 70, 120);
  rect(335, 85 - m, 45, 140);
  rect(170 + m, 210, 60, 110);

  fill(210, 10, 95);
  ellipse(300, 200, 36 * s, 36 * s);
  ellipse(210, 210, 18 * s, 18 * s);
  ellipse(390, 200, 24 * s, 24 * s);
  ellipse(100, 310, 22 * s, 22 * s);
  ellipse(510, 280, 20 * s, 20 * s);

  stroke(210, 25, 75);
  strokeWeight(4);
  line(250 + m, 40, 310, 300);
  line(320, 40, 120 + m, 320);
  line(380, 85, 500 - m, 280);

  noStroke();

  fill((275 + r + t * 0.3) % 360, 70, 90);
  triangle(60, 180 + m, 120, 120 + m, 180, 190 + m);
  triangle(430, 220 - m, 560, 210 - m, 500, 330 - m);

  fill((195 + r + t * 0.3) % 360, 75, 95);
  rect(260 + m, 165, 85, 22);
  rect(260 - m, 195, 120, 18);
  rect(240 + m, 220, 70, 20);

  fill(210, 5, 100);
  ellipse(70, 70, 10 * s, 10 * s);
  ellipse(530, 60, 12 * s, 12 * s);
  ellipse(560, 120, 8 * s, 8 * s);
  ellipse(80, 350, 14 * s, 14 * s);
  ellipse(540, 340, 10 * s, 10 * s);

  if (keyIsPressed && (key == 'g' || key == 'G') && saved == false) {
    saveGif("abstract_animation", 5);
    saved = true;
  }

  if (!keyIsPressed) {
    saved = false;
  }
}
