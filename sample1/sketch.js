function setup() {
  createCanvas(600, 400);
  background('#0f172a');

  stroke('#334155');
  strokeWeight(2);
  line(0, 200, 600, 200);
  line(300, 0, 300, 400);
  line(50, 50, 550, 350);
  line(550, 50, 50, 350);

  noStroke();
  fill('#1e3a8a');
  rect(40, 40, 140, 90);
  rect(420, 50, 130, 80);
  rect(220, 250, 160, 100);
  rect(70, 260, 90, 70);
  rect(455, 250, 80, 95);

  fill('#f59e0b');
  ellipse(120, 90, 90, 90);
  ellipse(480, 95, 60, 60);
  ellipse(310, 300, 110, 110);

  fill('#ef4444');
  triangle(210, 70, 290, 160, 150, 170);
  triangle(390, 140, 470, 60, 520, 170);
  triangle(200, 330, 260, 220, 330, 340);

  fill('#22c55e');
  rect(250, 40, 70, 120);
  rect(335, 85, 45, 140);
  rect(170, 210, 60, 110);

  fill('#e2e8f0');
  ellipse(300, 200, 36, 36);
  ellipse(210, 210, 18, 18);
  ellipse(390, 200, 24, 24);
  ellipse(100, 310, 22, 22);
  ellipse(510, 280, 20, 20);

  stroke('#94a3b8');
  strokeWeight(4);
  line(250, 40, 310, 300);
  line(320, 40, 120, 320);
  line(380, 85, 500, 280);

  noStroke();
  fill('#a855f7');
  triangle(60, 180, 120, 120, 180, 190);
  triangle(430, 220, 560, 210, 500, 330);

  fill('#38bdf8');
  rect(260, 165, 85, 22);
  rect(260, 195, 120, 18);
  rect(240, 220, 70, 20);

  fill('#f8fafc');
  ellipse(70, 70, 10, 10);
  ellipse(530, 60, 12, 12);
  ellipse(560, 120, 8, 8);
  ellipse(80, 350, 14, 14);
  ellipse(540, 340, 10, 10);

  noLoop();
}
