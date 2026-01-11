import * as pc from "playcanvas"

export default class Hitbox {
    constructor(app, parent, scale, offset) {
        this.app = app
        // Create an entity to represent the volume's transform
        this.entity = new pc.Entity("Hitbox_Volume")
        parent.addChild(this.entity)

        this.entity.setLocalPosition(offset)
        this.entity.setLocalScale(scale)

        // Internal math helpers
        this._invTransform = new pc.Mat4()
    }

    containsPoint(point) {
        // 1. Get the world transform of our hitbox and invert it
        // This moves the 'world' point into the hitbox's local 'cube' space
        this._invTransform.copy(this.entity.getWorldTransform()).invert()

        const localPoint = new pc.Vec3()
        this._invTransform.transformPoint(point, localPoint)

        // 2. In local space, the box extends from -0.5 to 0.5 on all axes
        // because the 'render' cube/unit scale is 1.
        return (
            Math.abs(localPoint.x) <= 0.5 &&
            Math.abs(localPoint.y) <= 0.5 &&
            Math.abs(localPoint.z) <= 0.5
        )
    }
}
