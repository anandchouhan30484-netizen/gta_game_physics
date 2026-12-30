// 1. Physics World Setup
const world = new CANNON.World();
world.gravity.set(0, -9.82, 0);

// 2. Three.js Scene Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Sky color
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 3. Ground
const groundBody = new CANNON.Body({ mass: 0 });
groundBody.addShape(new CANNON.Plane());
groundBody.quaternion.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), -Math.PI / 2);
world.addBody(groundBody);

const groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshBasicMaterial({color: 0x444444}));
groundMesh.rotation.x = -Math.PI / 2;
scene.add(groundMesh);

// 4. Create City Buildings
function createBuilding(x, z, width, height) {
    const buildingGeo = new THREE.BoxGeometry(width, height, width);
    const buildingMat = new THREE.MeshBasicMaterial({color: 0xaaaaaa});
    const building = new THREE.Mesh(buildingGeo, buildingMat);
    building.position.set(x, height/2, z);
    scene.add(building);
}

// Add some buildings
for(let i = 0; i < 20; i++) {
    const x = (Math.random() - 0.5) * 150;
    const z = (Math.random() - 0.5) * 150;
    const h = Math.random() * 20 + 5;
    createBuilding(x, z, 10, h);
}

// 5. Car
const carBody = new CANNON.Body({ mass: 5 });
carBody.addShape(new CANNON.Box(new CANNON.Vec3(1, 0.5, 2)));
carBody.position.set(0, 1, 0);
world.addBody(carBody);

const carMesh = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 4), new THREE.MeshBasicMaterial({color: 0xff0000}));
scene.add(carMesh);

// Controls
const keys = {};
window.addEventListener('keydown', (e) => keys[e.key] = true);
window.addEventListener('keyup', (e) => keys[e.key] = false);

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    const speed = 10;
    const rotSpeed = 0.05;

    if (keys['ArrowUp']) {
        carBody.velocity.x = -Math.sin(carBody.rotation.y) * speed;
        carBody.velocity.z = -Math.cos(carBody.rotation.y) * speed;
    }
    if (keys['ArrowLeft']) carBody.rotation.y += rotSpeed;
    if (keys['ArrowRight']) carBody.rotation.y -= rotSpeed;

    world.step(1/60);
    
    carMesh.position.copy(carBody.position);
    carMesh.rotation.copy(carBody.rotation);
    
    // Camera Follow
    camera.position.x = carBody.position.x + Math.sin(carBody.rotation.y) * 15;
    camera.position.y = carBody.position.y + 5;
    camera.position.z = carBody.position.z + Math.cos(carBody.rotation.y) * 15;
    camera.lookAt(carBody.position);

    renderer.render(scene, camera);
}
animate();
