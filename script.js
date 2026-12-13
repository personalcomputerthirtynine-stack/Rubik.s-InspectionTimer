var startTime = true;
var dateNow;
var started = false;
var pausedSince = false;
var pausedFor = 0;

const seconds = document.getElementById("sec");
const centiseconds = document.getElementById("cen");
const startbutton = document.getElementById("start");
const resetbutton = document.getElementById("reset");

const sound8 = new Audio('8.mp3');
const sound12 = new Audio('12.mp3');
const sounddnf = new Audio('17.mp3');
const beep = new Audio('beep.mp3');

let played8 = false;
let played12 = false;
let playeddnf = false;

function elapseTimer() {
    dateNow = Date.now();
    var centis = Math.floor(((dateNow - startTime - pausedFor) / 10) % 100).toString();
    if (centis.length == 1) {
        centis = "0" + centis;
    }
    centiseconds.textContent = centis;
    seconds.textContent = Math.floor(((dateNow - startTime - pausedFor) / 1000));

    if (started) {
        requestAnimationFrame(elapseTimer);
    } else {
        pausedSince = dateNow;
    }
}

function startTimer() {
    beep.play();
    started = !started;
    if (started) {
        if (!pausedSince) {
            startTime = Date.now();
        } else {
            pausedFor += Date.now() - pausedSince;
        }
        elapseTimer();
    }
}

function resetTimer() {
    beep.play();
    if (!started) {
        pausedFor = 0;
        pausedSince = false;
        seconds.textContent = 0;
        centiseconds.textContent = "00";
        played8 = false;
        played12 = false;
        playeddnf = false;
    } else {
        document.body.style.setProperty("--bg-color", "black");
        document.body.style.setProperty("--text-color", "white");
    }
}

function checkBg() {
    if (seconds.textContent < 8) {
        document.body.style.setProperty("--bg-color", "rgb(6, 231, 6)");
    } if (seconds.textContent >= 8 && seconds.textContent < 12) {
        document.body.style.setProperty("--bg-color", "rgb(202, 216, 1)");
        if (!played8) {
            sound8.play();
            played8 = true;
        }
    } if (seconds.textContent >= 12 && seconds.textContent < 15) {
        document.body.style.setProperty("--bg-color", "rgb(255, 153, 0)");
        if (!played12) {
            sound12.play();
            played12 = true;
        }
    } if (seconds.textContent >= 15 && seconds.textContent < 17) {
        document.body.style.setProperty("--bg-color", "rgb(255, 0, 0)");
    } if (seconds.textContent >= 17) {
        document.body.style.setProperty("--bg-color", "rgb(102, 0, 0)");
        document.body.style.setProperty("--text-color", "white");
        if (!playeddnf) {
            sounddnf.play();
            playeddnf = true;
        }
    } else {
        document.body.style.setProperty("--text-color", "black");
    }
    requestAnimationFrame(checkBg);
}
checkBg()

startbutton.addEventListener("pointerdown", startTimer);
resetbutton.addEventListener("pointerdown", resetTimer);
