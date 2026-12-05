function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {
  background("salmon");

  for (let i = 0; i < 5; i++) {

    let x = width * (i + 0.5) / 5;
    let y = height / 2;

    let mouseDistance = dist(mouseX, mouseY, x, y)

    if (mouseDistance < 25){
      fill("lightpink");
    } else {
      fill("lavenderblush");
    }

    circle(x, y, 50);
  }
}
    
function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
}
