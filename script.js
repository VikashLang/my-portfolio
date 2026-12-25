
let CELL_SIZE = Math.min(18, window.innerWidth * 0.014);
let CELL_GAP = 1;
let CELL_STEP = CELL_SIZE + CELL_GAP;

const ASCII_COLOR = "#ffffff";
const ASCII_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const BRIGHTNESS_THRESHOLD = 0.1;

const HOVER_RADIUS = 10;
const HOVER_PUSH = 7;
const HOVER_EASE = 0.1;
const SCATTER_RANGE = 20;
const SCATTER_EASE = 0.075;
const GRAVITY = 0.05;
const BOUNCE = 0.25;
const RESET_EASE = 0.05;
const STAGGER_FRAMES = 18;
const MOBILE_WIDTH = 768;

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");

const pixelRatio = window.devicePixelRatio || 1;

let phase = "logo";
const cursor = { col: -999, row: -999 };

let gridCols, gridRows, asciiCells;


function radnomAsciiChar() {
    return ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
}


// MOBILE SMILEY
function buildSmileyFace() {

    asciiCells = [];

    const smiley = [
        "                                  ",
        "          XX           XX          ",
        "         X XX         XXXX          ",
        "         XX  X       X  XX          ",
        "         X  X XXXXXXX X  X          ",
        "         X X           X X          ",
        "        X X             X X         ",
        "        X                 X         ",
        "       XX   XX       XX   XX           ",
        "  XXXXXX    XX       XX   XXXXXXX    ",
        "       XX       XXX       XX           ",
        "  XXXXXXXX      XXX      XXXXXXXX         ",
        "         XXX           XXX           ",
        "          XXX         XXX            ",
        "           XXXXXXXXXXXX              ",
    ];

    const smileyWidth = Math.max(...smiley.map(line => line.length));

    const startCol = Math.floor((gridCols - smileyWidth) / 2);
    const startRow = Math.floor((gridRows - smiley.length) / 2);

    smiley.forEach((line, row) => {

        [...line].forEach((char, col) => {

            if (
                char === "X" &&
                startCol + col >= 0 &&
                startCol + col < gridCols &&
                startRow + row >= 0 &&
                startRow + row < gridRows
            ) {

                asciiCells.push({
                    col: startCol + col,
                    row: startRow + row,
                    char: radnomAsciiChar(),
                    offsetX: 0,
                    offsetY: 0,
                    fallSpeed: 0,
                    wait: 0,
                    scatterX: (Math.random() - 0.5) * SCATTER_RANGE,
                    scatterY: (Math.random() - 0.5) * SCATTER_RANGE
                });

            }

        });

    });

}


// DESKTOP MADE BY HUMAN
function buildMadeByHuman() {

    asciiCells = [];

    const letters = {

        A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],

        B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],

        D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],

        E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],

        H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],

        M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],

        N: ["10001", "11001", "11001", "10101", "10011", "10011", "10001"],

        U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],

        // ADDED MISSING Y
        Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"]

    };

    const text = "MADE BY HUMAN";

    const letterGap = 2;
    const wordGap = 5;

    let pattern = Array.from({ length: 7 }, () => "");

    for (const char of text) {

        for (let row = 0; row < 7; row++) {

            if (char === " ") {

                pattern[row] += " ".repeat(wordGap);

            } else {

                pattern[row] += letters[char][row] + " ".repeat(letterGap);

            }

        }

    }

    console.log("Pattern:", pattern);
    console.log("Pattern length:", pattern.length);

    if (pattern.length === 0 || !pattern[0]) {
        console.error("Pattern was not generated correctly:", pattern);
        return;
    }

    const patternWidth = pattern[0].length;

 const scale = Math.max(1, Math.floor(
    Math.min(
        (gridCols - 4) / patternWidth,
        (gridRows - 4) / 7
    )
));

    if (scale < 1) {
        console.error("Screen is too small for MADE BY HUMAN");
        return;
    }

    const startCol = Math.floor(
    (gridCols - patternWidth * scale) / 2
);

    const startRow = Math.floor(
    (gridRows - 7 * scale) / 2
);

    pattern.forEach((line, row) => {

        [...line].forEach((char, col) => {

            if (char === "1") {

    for (let sx = 0; sx < scale; sx++) {
    for (let sy = 0; sy < scale; sy++) {

        // Duplicate horizontally to make letters thicker
        for (let thickness = 0; thickness < 2; thickness++) {

            asciiCells.push({
                col: startCol + col * scale + sx + thickness,
                row: startRow + row * scale + sy,

                char: radnomAsciiChar(),

                offsetX: 0,
                offsetY: 0,
                fallSpeed: 0,
                wait: 0,

                scatterX: (Math.random() - 0.5) * SCATTER_RANGE,
                scatterY: (Math.random() - 0.5) * SCATTER_RANGE
            });

        }
    }
}

            }

        });

    });

    console.log("Generated cells:", asciiCells.length);
    console.log("Grid:", gridCols, gridRows);
    console.log("Pattern:", patternWidth, "x 7");
    console.log("Scale:", scale);

}


// BUILD LOGO
function buildAsciiFromLogo() {

    if (window.innerWidth < MOBILE_WIDTH) {

        CELL_SIZE = 8;
        CELL_GAP = 1;

    } else {

        CELL_SIZE = Math.min(16, window.innerWidth * 0.012);
        CELL_GAP = 3;

    }

    CELL_STEP = CELL_SIZE + CELL_GAP;

    gridCols = Math.floor(window.innerWidth / CELL_STEP);
    gridRows = Math.floor(window.innerHeight / CELL_STEP);

    canvas.width = window.innerWidth * pixelRatio;
    canvas.height = window.innerHeight * pixelRatio;

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    if (window.innerWidth < MOBILE_WIDTH) {

        buildSmileyFace();

    } else {

        buildMadeByHuman();

    }

    phase = "logo";

}


// MOVE CELLS
function easeToward(cell, targetX, targetY, ease) {

    cell.offsetX += (targetX - cell.offsetX) * ease;
    cell.offsetY += (targetY - cell.offsetY) * ease;

}


// STAGGER
function staggerCells() {

    for (const cell of asciiCells) {

        cell.wait = Math.floor(Math.random() * STAGGER_FRAMES);

    }

}


// UPDATE CELLS
function updateAsciiCells() {

    let everyoneHome = phase === "returning";

    for (const cell of asciiCells) {

        if (cell.wait > 0) {

            cell.wait--;
            everyoneHome = false;
            continue;

        }

        if (phase === "scattered") {

            easeToward(cell, cell.scatterX, cell.scatterY, SCATTER_EASE);

        } else if (phase === "fallen") {

            const floorOffset = gridRows - 1 - cell.row;

            cell.fallSpeed += GRAVITY;
            cell.offsetY += cell.fallSpeed;

            if (cell.offsetY > floorOffset) {

                cell.offsetY = floorOffset;
                cell.fallSpeed *= -BOUNCE;

            }

        } else if (phase === "returning") {

            easeToward(cell, 0, 0, RESET_EASE);

            if (
                Math.abs(cell.offsetX) > 0.05 ||
                Math.abs(cell.offsetY) > 0.05
            ) {

                everyoneHome = false;

            }

        } else if (phase === "logo") {

            let targetX = 0;
            let targetY = 0;

            const distX = cell.col - cursor.col;
            const distY = cell.row - cursor.row;

            const distance = Math.sqrt(
                distX * distX + distY * distY
            );

            if (distance < HOVER_RADIUS && distance > 0) {

                const push = (1 - distance / HOVER_RADIUS) * HOVER_PUSH;

                targetX = (distX / distance) * push;
                targetY = (distY / distance) * push;

            }

            easeToward(cell, targetX, targetY, HOVER_EASE);

        }

        if (everyoneHome) phase = "logo";

    }

}


// DRAW ASCII
function drawAscii() {

    context.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    context.font = `bold ${CELL_SIZE}px monospace`;
    context.textBaseline = "top";
    context.textAlign = "center";
    context.fillStyle = ASCII_COLOR;

    for (const { col, row, char, offsetX, offsetY } of asciiCells) {

        const x = (col + offsetX) * CELL_STEP + CELL_SIZE / 2;
        const y = (row + offsetY) * CELL_STEP;

        context.fillText(char, x, y);

    }

}


// ANIMATION LOOP
function renderLoop() {

    if (asciiCells.length > 0) {

        updateAsciiCells();
        drawAscii();

    }

    requestAnimationFrame(renderLoop);

}


// MOUSE MOVEMENT
window.addEventListener("mousemove", (event) => {

    cursor.col = event.clientX / CELL_STEP;
    cursor.row = event.clientY / CELL_STEP;

});


// TOUCH MOVEMENT
window.addEventListener("touchmove", (event) => {

    const touch = event.touches[0];

    cursor.col = touch.clientX / CELL_STEP;
    cursor.row = touch.clientY / CELL_STEP;

});


// CLICK ANIMATION
window.addEventListener("click", () => {

    if (asciiCells.length === 0) return;

    if (phase === "logo") {

        phase = "scattered";
        staggerCells();

    } else if (phase === "scattered") {

        phase = "fallen";

        for (const cell of asciiCells) {
            cell.fallSpeed = 0;
        }

    } else if (phase === "fallen") {

        phase = "returning";
        staggerCells();

    }

});


// INITIALIZE
buildAsciiFromLogo();
renderLoop();


// RESIZE
window.addEventListener("resize", () => {

    phase = "logo";
    buildAsciiFromLogo();

});


// GSAP SECOND PART
document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const childSplit = new SplitText(".project-details", {

        type: "lines",
        linesClass: "split-child",
        mask: "lines"

    });

    gsap.from(childSplit.lines, {

        duration: 1.5,
        yPercent: 100,
        ease: "power4",
        stagger: 0.1,

        scrollTrigger: {

            trigger: ".project-details",
            start: "top 80%",
            end: "+=400",
            scrub: 1,
            markers: true

        }

    });

    const split = SplitText.create(
        ".nav-bar li,.project-details a,.date p,.project_description p",
        {
            type: "words",
            wordsClass: "word"
        }
    );

});
