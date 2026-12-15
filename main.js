const box = document.querySelector(".box"); //TODO: add lighting, open lid, js pizza
const faces = document.querySelectorAll(".box-face");

const sensitivity = 0.2;
const keyStep = 15; //degrees rotated per key press
const friction = 0.9; //closer to 1.0 = slides longer

let isDragging = false;
let rotateX = 0;
let rotateY = 0;
let startX = 0;
let startY = 0;

let velocityX = 0;
let velocityY = 0;

function updateTransform() {
    box.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    // lighting();
}

box.addEventListener("mousedown", (event) => {
    isDragging = true;

    startX = event.clientX;
    startY = event.clientY;

    velocityX = 0;
    velocityY = 0;
    box.style.cursor = "grabbing";
});

window.addEventListener("mouseup", (event) => {
    isDragging = false;
    box.style.cursor = "grab";

});

window.addEventListener("mousemove", (event) => {
    if (!isDragging) return;

    let deltaX = startX - event.clientX;
    let deltaY = startY - event.clientY;

    velocityX = deltaY * sensitivity; //rotateY is horizontal
    velocityY = -deltaX * sensitivity;

    rotateX += velocityX;
    rotateY += velocityY;

    startX = event.clientX;
    startY = event.clientY;

    updateTransform();
    // console.log("∆X: ", deltaX, "∆Y ", deltaY);
});

window.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "ArrowUp":
            rotateX += keyStep;
            break;
        case "ArrowDown":
            rotateX -= keyStep;
            break;
        case "ArrowLeft":
            rotateY -= keyStep;
            break;
        case "ArrowRight":
            rotateY += keyStep;
            break;
        default:
            return;
    }
    // console.log("X: ", rotateX, "Y: ", rotateY);
    updateTransform();
    event.preventDefault();
})

function inertia() {
    if (!isDragging && (Math.abs(velocityX) > 0.01 || Math.abs(velocityY) > 0.01)) {
        rotateX += velocityX;
        rotateY += velocityY;

        velocityX *= friction;
        velocityY *= friction;

        updateTransform();
    }
    requestAnimationFrame(inertia);
}

inertia();

// function lighting() {
// }