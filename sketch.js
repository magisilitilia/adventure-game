///add a made you look hover button in the bottom corner, if you click it then the Michael room appears

///display an image on screen
var logo;
var peter;
var john;
var maria;
var natalie;
var sercan;
var michael;
var scrollImg;
var scrollImgs;
var knight;
var taylor;
var matt;
let current = "start";
let music;
let sparkleSound;

//backpack management
let scrolls = {};

//sparkles and mage appears

let roomStart = 0; // the clock time (ms) when you entered the current room
let lastRoom = ""; // remembers which room you were in last frame, to detect a room change
let sparkles = []; // the list of all sparkles currently floating on screen

function drawWizard(img, y) { // draws one wizard with the fade-in; img = which wizard, y = vertical position
  let t = millis() - roomStart; // how many ms have passed since you entered this room
  // 0 to 0.8s: just sparkles. 0.8s to 2s: wizard fades in.
  let a = constrain(map(t, 250, 1500, 0, 255), 0, 255); // converts time into opacity: 0 (invisible) to 255 (solid)
  tint(255, a); // applies that opacity to the next image drawn (255 = keep colors normal)
  image(img, width / 2, y); // draws the wizard, centered horizontally
  noTint(); // turns the tint off so other images aren't faded too
  drawSparkles(width / 2, y, t); // draws the sparkles around the wizard's position
} // end of drawWizard

function drawSparkles(cx, cy, t) { // cx, cy = center of the sparkle area; t = time in this room
  push(); // saves current drawing settings so we can restore them later
  noStroke(); // sparkle dots get no outline
  if (t < 1800) { // only spawn new sparkles during the first 1.8 seconds
    for (let i = 0; i < 2; i++) { // how many new sparkles per frame (raise for more sparkle)
      sparkles.push({ // adds one new sparkle to the list
        x: cx + random(-120, 120), // random horizontal spot near the wizard
        y: cy + random(-140, 140), // random vertical spot near the wizard
        life: 255, // starts fully visible, fades toward 0
        size: random(3, 8), // random size for each sparkle
      }); // end of the new sparkle
    } // end of the spawn loop
  } // end of the "only first 1.8 seconds" check
  for (let s of sparkles) { // goes through every sparkle currently alive
    fill(255, 240, 150, s.life); // soft gold color, fading as life drops
    ellipse(s.x, s.y, s.size); // draws the round center of the sparkle
    stroke(255, 255, 200, s.life); // pale yellow color for the cross lines
    line(s.x - s.size * 1.5, s.y, s.x + s.size * 1.5, s.y); // horizontal line of the star shape
    line(s.x, s.y - s.size * 1.5, s.x, s.y + s.size * 1.5); // vertical line of the star shape
    noStroke(); // turns the outline off again for the next sparkle's dot
    s.life -= 6; // fades the sparkle a little each frame (bigger number = faster fade)
    s.y -= 0.5; // drifts the sparkle upward slowly
  } // end of the per-sparkle loop
  sparkles = sparkles.filter((s) => s.life > 0); // removes sparkles that have fully faded
  pop(); // restores the drawing settings saved by push()
} // end of drawSparkles


////main function setup

async function setup() {
  createCanvas(800, 600);
  textAlign(CENTER, CENTER);
  textSize(16);
  rectMode(CENTER);
  imageMode(CENTER);

///load the fonts I want to use  
const fontsReady = Promise.all([
  document.fonts.load("16px montserrat"),
  document.fonts.load("bold 16px montserrat"),
  document.fonts.load("32px masonic-lodge"),
  document.fonts.load("bold 16px roboto-mono"),
]);
  
///load all the images at once so they load faster
[logo, peter, john, maria, matt, natalie, sercan, taylor,
 michael, scrollImg, scrollImgs, knight, music, sparkleSound] =
  await Promise.all([
    loadImage("UCF-LOGO.png"),
    loadImage("Peter.png"),
    loadImage("john.png"),
    loadImage("maria.png"),
    loadImage("matt.png"),
    loadImage("natalie.png"),
    loadImage("sercan.png"),
    loadImage("taylor.png"),
    loadImage("michael.png"),
    loadImage("scroll.png"),
    loadImage("scrolls.png"),
    loadImage("knight.png"),
    loadSound("graduationmusic.mp3"),
    loadSound("sparkle.mp3"),
  ]);

  await fontsReady; // ready up the fonts
  
  ///resize them a teeny bit smaller
  sercan.resize(300, 300);
  matt.resize(300, 300);
  john.resize(300, 300);
  maria.resize(300, 300);
  natalie.resize(300, 300);
  taylor.resize(300, 300);
  peter.resize(300, 300);
  natalie.resize(300, 300);
  logo.resize(100, 80);
}

///main draw function

function draw() {
  background(0);
  fill(255);
  textFont("montserrat"); 
  ///resets room so the sparkle effect happens again
  if (current !== lastRoom) { // true only on the first frame after you switch rooms
  roomStart = millis(); // restarts the timer so the effect replays from the beginning
  lastRoom = current; // saves the new room so this only runs once per entry
  sparkles = []; // clears leftover sparkles from the previous room
} // end of the room-change check

  //-------------------starting screen--------------------//

  if (current === "start") {
    fill(248, 221, 153);
    rect(width / 2, height - 80, 400, 600); //yellow bg
    push(); ///start of the blue lines
    stroke(120, 170, 220);
    for (let y = 265; y < height - 20; y += 30) {
      line(201, y, 600, y);
    } ///gridlines on paper
    line(240, 265, 240, height); //left blue line
    pop(); //end of the blue lines

    fill(255);
    image(logo, width / 2, 60); ///UCF logo
    text(
      "Welcome to the greatest adventure of all: 🎓 Higher Education!" +
        "\n\n Today you'll embark on a fulfilling journey to complete your Masters in Digital Media.",
      width / 2,
      155
    );
    fill(0); ///text color on the paper background
    textLeading(30); // Set the line height (leading) to 40 pixels
    push();
    textAlign(LEFT);
    text(
      " Type a number to select a class:\n" +
        check(scrolls.mediaAesthetics) +
        "1. Media Aesthetics\n" +
        check(scrolls.programMedia) +
        "2. Programming\n" +
        check(scrolls.computationalMedia) +
        "3. Computational Media\n" +
        check(scrolls.designMedia) +
        "4. Design for Interactive Media\n" +
        check(scrolls.storytelling) +
        "5. Interactive Storytelling\n" +
        check(scrolls.history) +
        "6. History and Theory\n" +
        check(scrolls.contemporary) +
        "7. Contemporary Topics\n" +
        check(scrolls.researchMethods) +
        "8. Research Methods\n" +
        check(scrolls.elective1 && scrolls.elective2) +
        "9. Electives\n" +
        check(scrolls.finalChoice) +
        "0. Select Thesis or Studio\n" +
        "        ENTER. Graduate!",
      215,
      height - 185
    );
    pop();
  } ////Media Aesthetics ///
  else if (current === "mediaAesthetics") {
    drawMediaAesthetics();
  } ////Program Media///
  else if (current === "programMedia") {
    drawprogramMedia();
  } ////Computational Media///
  else if (current === "computationalMedia") {
    drawcomputationalMedia();
  } ////Design Media///
  else if (current === "designMedia") {
    drawdesignMedia();
  } ///Interactive Storytelling///
  else if (current === "storytelling") {
    drawstorytelling();
  } ///History and Theory///
  else if (current === "history") {
    drawhistory();
  } ///Contemporary Media///
  else if (current === "contemporary") {
    drawcontemporary();
  } ///Research Methods///
  else if (current === "researchMethods") {
    drawresearchMethods();
  } /// Choice of Two Electives///
  else if (current === "electives") {
    drawelectives();
  } /// Draw Thesis or Studio///
  else if (current === "thesisOrStudio") {
    drawthesisOrStudio();
  } else if (current === "intentToGraduate") {
    drawintentToGraduate();
  } else if (current === "graduation") {
    drawgraduation();
  } else if (current === "finishCourses") {
    drawfinishCourses();
  } else if (current === "finishProgram") {
    drawfinishProgram();
}}

//--------------Back to the start screen----------------//
function keyPressed() {
  if (key === ESCAPE && current === "graduation") {
    scrolls = {};
    music.stop();
    current = "start";
    return;
  }
  if (key === " " && current !== "start") {
    current = "start";
    return; // stop here so nothing else runs this keypress
  }

  if (current === "intentToGraduate") {
    if (key === "f" || key === "F") {
    current = "graduation"
      music.rate(1);
      music.play();
  }
  }

  //--------------Pick a room number----------------//
  if (current === "start") {
    if (key === "1") current = "mediaAesthetics";
    if (key === "2") current = "programMedia";
    if (key === "3") current = "computationalMedia";
    if (key === "4") current = "designMedia";
    if (key === "5") current = "storytelling";
    if (key === "6") current = "history";
    if (key === "7") current = "contemporary";
    if (key === "8") current = "researchMethods";
    if (key === "9") current = "electives";
    if (
      scrolls.mediaAesthetics == true &&
      scrolls.programMedia == true &&
      scrolls.computationalMedia == true &&
      scrolls.designMedia == true &&
      scrolls.storytelling == true &&
      scrolls.history == true &&
      scrolls.contemporary == true &&
      scrolls.researchMethods == true &&
      scrolls.elective1 == true &&
      scrolls.elective2 == true &&
      key === "0"
    )
      current = "thesisOrStudio";
    if (
      scrolls.mediaAesthetics == true &&
      scrolls.programMedia == true &&
      scrolls.computationalMedia == true &&
      scrolls.designMedia == true &&
      scrolls.storytelling == true &&
      scrolls.history == true &&
      scrolls.contemporary == true &&
      scrolls.researchMethods == true &&
      scrolls.elective1 == true &&
      scrolls.elective2 == true &&
      (scrolls.finalChoice == "thesis" || scrolls.finalChoice == "studio") &&
      key === ENTER
    )
    current= "intentToGraduate";
  if ((!scrolls.mediaAesthetics ||
      !scrolls.programMedia ||
      !scrolls.computationalMedia ||
      !scrolls.designMedia ||
      !scrolls.storytelling ||
      !scrolls.history ||
      !scrolls.contemporary ||
      !scrolls.researchMethods ||
      !scrolls.elective1 ||
      !scrolls.elective2) && key ==="0") 
    current = "finishCourses";
  if ((!scrolls.mediaAesthetics ||
      !scrolls.programMedia ||
      !scrolls.computationalMedia ||
      !scrolls.designMedia ||
      !scrolls.storytelling ||
      !scrolls.history ||
      !scrolls.contemporary ||
      !scrolls.researchMethods ||
      !scrolls.elective1 ||
      !scrolls.elective2 ||
      !scrolls.finalChoice) && key === ENTER)
    current = "finishProgram";
  }
  //--------------Collect scrolls----------------//
  else if (current === "mediaAesthetics") {
    if (key === "a" || key === "A") scrolls.mediaAesthetics = true;
  } else if (current === "programMedia") {
    if (key === "a" || key === "A") scrolls.programMedia = true;
  } else if (current === "computationalMedia") {
    if (key === "a" || key === "A") scrolls.computationalMedia = true;
  } else if (current === "designMedia") {
    if (key === "a" || key === "A") scrolls.designMedia = true;
  } else if (current === "storytelling") {
    if (key === "a" || key === "A") scrolls.storytelling = true;
  } else if (current === "history") {
    if (key === "a" || key === "A") scrolls.history = true;
  } else if (current === "contemporary") {
    if (key === "a" || key === "A") scrolls.contemporary = true;
  } else if (current === "researchMethods") {
    if (key === "a" || key === "A") scrolls.researchMethods = true;
  } else if (current === "electives") {
    if (key === "a" || key === "A") scrolls.elective1 = true;
    if (key === "b" || key === "B") scrolls.elective2 = true;
  } else if (current === "thesisOrStudio") {
    if (key === "a" || key === "A") scrolls.finalChoice = "thesis";
    if (key === "b" || key === "B") scrolls.finalChoice = "studio";
  }
}

///// checkmarks if you have / haven't collected a scoll yes

function check(done) {
  return done ? "✓     " : "        ";
}

//// different rooms

function drawMediaAesthetics() {
  if (!scrolls.mediaAesthetics) {
    drawWizard(matt, 200);
    text(
      "You enter a dark room. A Mage of Max appears and offers to teach you.\n\nPress A to Accept\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      485
    );
  } else {
    drawWizard(scrollImg, 200);
    text(
      "The Mage hands you a scroll of Media Aesthetics\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      400
    );
  }
}

function drawprogramMedia() {
  if (!scrolls.programMedia) {
    drawWizard(peter, 200);
    text(
      "You enter a dark room. A Mage appears and offers to teach you.\n\nPress A to Accept\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      450
    );
  } else {
    drawWizard(scrollImg, 200);
    text(
      "The Mage hands you a scroll of Programming for Digital Media\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      400
    );
  }
}

function drawcomputationalMedia() {
  if (!scrolls.computationalMedia) {
    drawWizard(john, 200);
    text(
      "You enter a dark room. A Mage appears and offers to teach you.\n\nPress A to Accept\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      485
    );
  } else {
    drawWizard(scrollImg, 200);
    text(
      "The Mage hands you a scroll of Computational Media\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      400
    );
  }
}
function drawdesignMedia() {
  if (!scrolls.designMedia) {
    drawWizard(taylor, 200);
    text(
      "You enter a dark room. A Mage appears and offers to teach you.\n\nPress A to Accept\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      450
    );
  } else {
    drawWizard(scrollImg, 200);
    text(
      "The Mage hands you a scroll of Design for Interactive Media\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      400
    );
  }
}
function drawstorytelling() {
  if (!scrolls.storytelling) {
    drawWizard(natalie, 200);
    text(
      "You enter a dark room. A Mage appears and offers to teach you.\n\nPress A to Accept\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      450
    );
  } else {
    drawWizard(scrollImg, 200);
    text(
      "📜 The Mage hands you a scroll of Interactive Storytelling\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      400
    );
  }
}
function drawhistory() {
  if (!scrolls.history) {
    drawWizard(taylor, 200);
    text(
      "You enter a dark room. A Mage appears and offers to teach you.\n\nPress A to Accept\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      450
    );
  } else {
    drawWizard(scrollImg, 200);
    text(
      "The Mage hands you a scroll of History and Theory of Dynamic Media\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      400
    );
  }
}
function drawcontemporary() {
  if (!scrolls.contemporary) {
    drawWizard(natalie, 200);
    text(
      "You enter a dark room. A Mage appears and offers to teach you.\n\nPress A to Accept\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      450
    );
  } else {
    drawWizard(scrollImg, 200);
    text(
      "The Mage hands you a scroll of Contemporary Topics\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      400
    );
  }
}
function drawresearchMethods() {
  if (!scrolls.researchMethods) {
    drawWizard(maria, 200);
    text(
      "You enter a dark room. A Mage appears and offers to teach you.\n\nPress A to Accept\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      450
    );
  } else {
    drawWizard(scrollImg, 200);
    text(
      "The Mage hands you a scroll of Research Methods\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      400
    );
  }
}
function drawelectives() {
  if (scrolls.elective1 && scrolls.elective2) {
    drawWizard(scrollImgs, 200);
    text(
      "You are handed two scrolls!\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      400
    );
  } else {
    let Mage1 = scrolls.elective1
      ? "Elective 1: 📜 Scroll collected!"
      : "Press A to select a random elective";
    let Mage2 = scrolls.elective2
      ? "Elective 2: 📜 Scroll collected!"
      : "Press B to select a random elective";
    text(
      "You enter a dark room.\n\n To graduate, you'll need to select two electives from the\n Digital Media, Communication or Film Department.\n\n" +
        Mage1 +
        "\n\n" +
        Mage2 +
        "\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      height / 2
    );
  }
}
function drawthesisOrStudio() {
  if (!scrolls.finalChoice) {
    drawWizard(sercan, 200);
    text(
      "You enter a dark room. A Mage appears and offer to guide you.\n\nPress A for Thesis  ||  Press B for Studio Project\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      485
    );
  } else {
    let path =
      scrolls.finalChoice === "thesis" ? "📝 Thesis. \n\n You stand in front of a thesis panel. \n You are nervous but they've said you did a great job presenting your writing." : "🎭 Studio Project.\n\n You stand in front of an adoring audience. \n They clap as you present your project in the Digital Media Studio.";
    drawWizard(scrollImg, 200);
    text(
      "You've chosen: " +
        path +
        "\n\nSPACEBAR: Back to Graduate Plan of Study",
      width / 2,
      485
    );
  }
}

function drawfinishCourses() {
  drawWizard(michael, 200);
  text("Wait right there! \n You need to finish all of your classes before you can select Thesis or Studio Project.\n\n SPACEBAR: Back to Graduate Plan of Study", width / 2, 485);
}

function drawfinishProgram() {
  drawWizard(michael, 200);
  text("Wait right there! \n You need to finish the rest of the program before you can try to graduate\n\n SPACEBAR: Back to Graduate Plan of Study", width / 2, 485);
}
  
function drawintentToGraduate() {
  drawWizard(michael, 200);
  text("Wait right there! \n Before you can graduate, you need to file an Intent to Graduate form. Plain and simple.\n If you don't, then you can't walk at graduation.\n\n Press F to file. Seriously.\n\n SPACEBAR: Back to Graduate Plan of Study", width / 2, 485);
}

function drawgraduation() {
  drawWizard(knight, 200);
  text("You walk across the a stage in front of your peers and family. \n You are handed a blank leatherbound book. \n Your real diploma will arrive by owl in a few weeks.\n\n Congratulations, you graduated!\n\n Press ESC to start again.", width / 2, 485);

  if (!music.isPlaying()) {
    music.loop();
  }
}
