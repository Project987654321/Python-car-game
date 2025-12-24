let car = document.getElementById("car");
let obstacle = document.getElementById("obstacle");
let scoreText = document.getElementById("score");

let carLeft = 125;
let obstacleTop = -100;
let score = 0;

document.addEventListener("keydown", function(e) {
    if (e.key === "ArrowLeft" && carLeft > 0) {
        carLeft -= 25;
    }
    if (e.key === "ArrowRight" && carLeft < 250) {
        carLeft += 25;
    }
    car.style.left = carLeft + "px";
});

function gameLoop() {
    obstacleTop += 5;
    obstacle.style.top = obstacleTop + "px";

    if (obstacleTop > 500) {
        obstacleTop = -100;
        obstacle.style.left = Math.floor(Math.random() * 250) + "px";
        score++;
        scoreText.innerText = "Score: " + score;
    }

    let carRect = car.getBoundingClientRect();
    let obsRect = obstacle.getBoundingClientRect();

    if (
        carRect.left < obsRect.right &&
        carRect.right > obsRect.left &&
        carRect.top < obsRect.bottom &&
        carRect.bottom > obsRect.top
    ) {
        alert("💥 Game Over! Score: " + score);
        location.reload();
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();