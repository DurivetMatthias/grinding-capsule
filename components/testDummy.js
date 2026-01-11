import * as pc from "playcanvas"
import { TAGS } from "../logic/enums.js"

export default class TestDummy {
    constructor(app, startPosition) {
        this.app = app

        // Setup Visual Entity
        this.entity = new pc.Entity("TestDummy")
        this.entity.setPosition(startPosition)
        this.app.root.addChild(this.entity)
        this.entity.tags.add(TAGS.DAMAGEABLE)

        this.visual = new pc.Entity("TestDummyVisual")
        this.visual.addComponent("render", { type: "capsule" })
        this.visual.setLocalScale(1, 1, 1)
        this.visual.setLocalPosition(0, 1, 0)
        this.entity.addChild(this.visual)

        const material = new pc.StandardMaterial()
        material.diffuse.set(0.5, 0, 0)
        material.update()
        this.visual.render.meshInstances[0].material = material
    }
}
