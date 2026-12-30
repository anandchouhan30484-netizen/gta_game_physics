// 1. Physics World Setup
const world = new CANNON.World();
world.gravity.set(0, -9.82, 0);

// 2. Three.js Scene Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 3. Train Track (Fixed Path)
const trackPoints = [
    new THREE.Vector3(-50, 0, -50),
    new THREE.Vector3(50, 0, -50),
    new THREE.Vector3(50, 0, 50),
    new THREE.Vector3(-50, 0, 50)
];

const trackGeo = new THREE.BufferGeometry().setFromPoints(trackPoints);
const trackMat = new THREE.LineBasicMaterial({color: 0x000000, linewidth: 5});
const trackLine = new THREE.LineLoop(trackGeo, trackMat);
scene.add(trackLine);

// 4. Train Object
const train = new THREE.Mesh(new THREE.BoxGeometry(4, 2, 10), new THREE.MeshBasicMaterial({color: 0x0000ff}));
scene.add(train);

// 5. Animation Variables
let progress = 0;
let isTrainMoving = true;

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    if (isTrainMoving) {
        progress += 0.005;
        if (progress >= 1) progress = 0;

        // Calculate position along the track
        const p1 = trackPoints[Math.floor(progress * trackPoints.length)];
        const p2 = trackPoints[(Math.floor(progress * trackPoints.length) + 1) % trackPoints.length];
        
        train.position.lerpVectors(p1, p2, (progress * trackPoints.length) % 1);
        train.lookAt(p2);
    }

    camera.position.set(train.position.x + 20, train.position.y + 10, train.position.z + 20);
    camera.lookAt(train.position);

    renderer.render(scene, camera);
}
animate();
