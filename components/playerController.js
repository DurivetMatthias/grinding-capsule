import * as pc from "playcanvas"
import Hitbox from "../components/hitboxVolume.js"
import { TAGS } from "../logic/enums.js"

export default class PlayerController {
    constructor(app, camera, startPosition) {
        this.app = app
        this.camera = camera

        // Setup Visual Entity
        this.entity = new pc.Entity("Player")
        this.entity.setPosition(startPosition)
        this.app.root.addChild(this.entity)

        this.visual = new pc.Entity("PlayerVisual")
        this.visual.addComponent("render", { type: "capsule" })
        this.visual.setLocalScale(1, 1, 1)
        this.visual.setLocalPosition(0, 1, 0)
        this.entity.addChild(this.visual)

        this.moveSpeed = 10
        this.velocity = new pc.Vec3()

        this.swordHitbox = new Hitbox(
            app,
            this.entity,
            new pc.Vec3(4, 1, 2),
            new pc.Vec3(0, 1, -1.5)
        )

        // Bind the update event
        this.app.on("update", this.update, this)
    }

    // Inside your Attack function
    performVolumeSwipe() {
        const enemies = this.app.root.findByTag(TAGS.DAMAGEABLE)
        enemies.forEach((enemy) => {
            console.log("enemy:", enemy)
            if (this.swordHitbox.containsPoint(enemy.getPosition())) {
                console.log("hit:", enemy)
            }
        })

        // Optional: Visual Debugging (shows the volume for 0.1 seconds)
        this.visualizeVolume()
    }

    visualizeVolume() {
        const transform = this.swordHitbox.entity.getWorldTransform()
        const corners = [
            new pc.Vec3(-0.5, -0.5, -0.5),
            new pc.Vec3(0.5, -0.5, -0.5),
            new pc.Vec3(0.5, 0.5, -0.5),
            new pc.Vec3(-0.5, 0.5, -0.5),
            new pc.Vec3(-0.5, -0.5, 0.5),
            new pc.Vec3(0.5, -0.5, 0.5),
            new pc.Vec3(0.5, 0.5, 0.5),
            new pc.Vec3(-0.5, 0.5, 0.5),
        ]

        corners.forEach((p) => transform.transformPoint(p, p))

        // Draw bottom square
        for (let i = 0; i < 4; i++)
            this.app.drawLine(corners[i], corners[(i + 1) % 4], pc.Color.YELLOW)
        // Draw top square
        for (let i = 4; i < 8; i++)
            this.app.drawLine(
                corners[i],
                corners[4 + ((i + 1) % 4)],
                pc.Color.YELLOW
            )
        // Draw vertical connectors
        for (let i = 0; i < 4; i++)
            this.app.drawLine(corners[i], corners[i + 4], pc.Color.YELLOW)
    }

    update(dt) {
        const kb = this.app.keyboard
        let x = 0
        let z = 0

        if (kb.isPressed(pc.KEY_W)) z -= 1
        if (kb.isPressed(pc.KEY_S)) z += 1
        if (kb.isPressed(pc.KEY_A)) x -= 1
        if (kb.isPressed(pc.KEY_D)) x += 1

        if (x !== 0 || z !== 0) {
            const move = new pc.Vec3(x, 0, z)
                .normalize()
                .scale(this.moveSpeed * dt)
            this.entity.translate(move)
        }

        if (kb.isPressed(pc.KEY_E)) this.performVolumeSwipe()

        // Camera follow (Basic Third Person)
        const playerPos = this.visual.getPosition()
        this.camera.setPosition(playerPos.x, playerPos.y + 20, playerPos.z - 20)
        this.camera.lookAt(playerPos)
    }
}
