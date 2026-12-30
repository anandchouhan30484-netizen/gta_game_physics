// Collision Sound Setup
const collisionSound = new Audio('collision.mp3');

// Physics Collision Detection (Cannon.js)
carBody.addEventListener("collide", (e) => {
    // Sirf tabhi sound bajaye agar impact force zyada ho
    if (e.contact.getImpactVelocityAlongNormal() > 2) {
        collisionSound.currentTime = 0; // Sound ko restart karein
        collisionSound.play();
    }
});
