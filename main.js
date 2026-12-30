const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

let currentMode = 'car';
const car = new THREE.Mesh(new THREE.BoxGeometry(2,1,4), new THREE.MeshBasicMaterial({color: 0xff0000}));
const train = new THREE.Mesh(new THREE.BoxGeometry(4,2,10), new THREE.MeshBasicMaterial({color: 0x0000ff}));
const plane = new THREE.Mesh(new THREE.ConeGeometry(1,4,4), new THREE.MeshBasicMaterial({color: 0xffffff}));
scene.add(car, train, plane);

function setVehicle(mode) { currentMode = mode; }

function animate() {
    requestAnimationFrame(animate);
    
    // Simple logic for each mode
    if(currentMode === 'car') {
        car.position.z -= 0.1;
        camera.position.set(car.position.x, car.position.y + 5, car.position.z + 15);
        camera.lookAt(car.position);
    } else if(currentMode === 'train') {
        train.position.x += 0.1;
        camera.position.set(train.position.x, train.position.y + 5, train.position.z + 15);
        camera.lookAt(train.position);
    } else if(currentMode === 'plane') {
        plane.position.y += 0.05;
        plane.position.z -= 0.2;
        camera.position.set(plane.position.x, plane.position.y + 5, plane.position.z + 15);
        camera.lookAt(plane.position);
    }
    
    renderer.render(scene, camera);
}
animate();
