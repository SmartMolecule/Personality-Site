const gameArea = document.getElementById("gameArea");
const startBtn = document.getElementById("startBtn");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const finalScore = document.getElementById("finalScore");

let score = 0;
let timeLeft = 30;
let gameInterval;
let countdown;

function randomColor(){
  const colors = ["#f12f6a","#4766ff","#00c9ff","#ffcc00","#00ff88"];
  return colors[Math.floor(Math.random()*colors.length)];
}

function createCircle(){
  const circle = document.createElement("div");
  const size = Math.random()*50 + 30;

  circle.classList.add("circle");
  circle.style.width = size + "px";
  circle.style.height = size + "px";
  circle.style.background = randomColor();

  circle.style.top = Math.random() * (gameArea.clientHeight - size) + "px";
  circle.style.left = Math.random() * (gameArea.clientWidth - size) + "px";

  circle.onclick = function(){
    score++;
    scoreDisplay.textContent = score;
    circle.remove();
  };

  gameArea.appendChild(circle);

  setTimeout(() => {
    if(circle.parentElement){
      circle.remove();
    }
  },1000);
}

function startGame(){
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  finalScore.textContent = "";
  startBtn.style.display = "none";

  gameInterval = setInterval(createCircle,800);

  countdown = setInterval(()=>{
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if(timeLeft <= 0){
      endGame();
    }
  },1000);
}

function endGame(){
  clearInterval(gameInterval);
  clearInterval(countdown);
  gameArea.innerHTML = "";
  finalScore.textContent = "🔥 Final Score: " + score;
  startBtn.style.display = "inline-block";
}

startBtn.addEventListener("click", startGame);