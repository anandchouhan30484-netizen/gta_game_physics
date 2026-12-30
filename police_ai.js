// Police AI Class
class PoliceAI {
    constructor(x, z) {
        this.body = new CANNON.Body({ mass: 5 });
        this.body.addShape(new CANNON.Box(new CANNON.Vec3(1, 1, 1)));
        this.body.position.set(x, 1, z);
        world.addBody(this.body);

        this.mesh = new THREE.Mesh(
            new THREE.BoxGeometry(2, 2, 2),
            new THREE.MeshBasicMaterial({ color: 0x0000ff }) // Blue for Police
        );
        scene.add(this.mesh);
        this.speed = 7;
    }

    update(playerPosition) {
        // Calculate direction towards player
        const dx = playerPosition.x - this.body.position.x;
        const dz = playerPosition.z - this.body.position.z;
        const distance = Math.sqrt(dx * dx + dz * dz);

        if (distance > 2) { // Stop if very close
            const vx = (dx / distance) * this.speed;
            const vz = (dz / distance) * this.speed;
            this.body.velocity.x = vx;
            this.body.velocity.z = vz;
        } else {
            this.body.velocity.set(0, 0, 0);
        }

        // Sync visual
        this.mesh.position.copy(this.body.position);
        this.mesh.quaternion.copy(this.body.quaternion);
    }
}

// Police spawn logic
const policeUnits = [new PoliceAI(20, 20), new PoliceAI(-20, -20)];

// Inside animate loop:
// policeUnits.forEach(p => p.update(carBody.position));
