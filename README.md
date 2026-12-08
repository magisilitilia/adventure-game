# The Greatest Adventure of All: Higher Education

A text-and-image adventure game about earning a Master's in Digital Media at UCF, built in p5.js. Pick your classes from a notebook-paper Plan of Study, meet a mage in each classroom, collect a scroll for every course, and try to make it to graduation without forgetting the paperwork.

![The Plan of Study start screen next to a classroom where a pixel-art mage appears in a burst of sparkles](screenshots/preview.png)

**▶ [Play it in your browser](https://magisilitilia.github.io/humphreys-scavenger-hunt/)** · **[View the sketch in the p5.js editor](https://editor.p5js.org/alissa.barendse/sketches)** ✏️

*Project 1: Adventure Game · Programming for Digital Media · UCF Digital Media MA · Fall 2026*

---

## How to play

| Key | What it does |
|---|---|
| `1` to `9` | Walk into a class from the Plan of Study |
| `A` | Accept the mage's offer and collect the scroll (in the Electives room, `A` and `B` pick one elective each) |
| `0` | Choose a Thesis or Studio Project (only after every class is done) |
| `Enter` | Try to graduate |
| `F` | File your Intent to Graduate form. Seriously. |
| `Spacebar` | Go back to the Plan of Study |
| `Esc` | Start over after graduation |

A ✓ appears next to each class on the Plan of Study once you've collected its scroll.

## The story

You start with a blank Plan of Study. Each class is a dark room where a mage offers to teach you. Accept, and they hand you a scroll. Collect all eight core courses and two electives, then choose your path: a thesis panel or a studio show. Try to skip ahead and an advisor stops you at the door. Forget the Intent to Graduate form and you won't walk. Get everything right and you cross the stage to receive a blank leatherbound book, because your real diploma arrives by owl.

## Assignment checklist

| Requirement | Where it is |
|---|---|
| At least 5 unique rooms | 14 rooms: the Plan of Study, 8 classrooms, Electives, Thesis or Studio, two "Wait right there!" advisor rooms, Intent to Graduate, and Graduation |
| Conditionals | Room switching in `draw()` and `keyPressed()`, plus the graduation gate that checks every scroll |
| At least 1 loop | `for` loops draw the notebook paper lines and spawn and update the sparkles |
| Custom art loaded from images | The mage portraits, scrolls, knight, and UCF logo |
| Something drawn in p5.js code | The notebook-paper Plan of Study and the sparkle particles |
| Audio | Graduation music loops on the final screen |
| Item to collect | Scrolls, one per class, stored in a `scrolls` backpack object |
| Success and failure states | Graduation is the win. Trying to pick Thesis or Graduate early sends you to the advisor's "Wait right there!" room. |
| Reset at the end | `Esc` on the graduation screen clears your scrolls and starts over |
| **Boss level:** something we didn't cover in class | Each room replays a timed entrance: sparkles burst first, then the mage fades in using `millis()`, `map()`, and `tint()` |

## Files

```
index.html               loads p5.js, p5.sound, and the fonts
sketch.js                all game logic
style.css                page styles
*.png                    mage portraits, scrolls, knight, UCF logo
graduationmusic.mp3      music for the graduation screen
sparkle.mp3              sparkle sound effect
```

## Run it yourself

The easiest way is the [live version](https://magisilitilia.github.io/humphreys-scavenger-hunt/) or the p5.js editor link above.

To run it locally, the files have to be served from a local web server (browsers block loading images straight from your hard drive). In VS Code, install the **Live Server** extension, open this folder, right-click `index.html`, and choose **Open with Live Server**.

## Credits

- Built with [p5.js](https://p5js.org/) and [p5.sound](https://p5js.org/reference/p5.sound/)
- Fonts: Montserrat and Masonic Lodge via Adobe Fonts

## AI usage
- Claude code was used as a partner and an instructor for this project. All code was retyped into the p5js web editor to ensure that every line was reviewed.
- Mage portraits were generated using Gemini Nano Banana
