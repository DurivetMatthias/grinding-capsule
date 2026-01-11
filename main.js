import * as pc from "playcanvas"
import PlayerController from "./components/playerController.js"
import TestDummy from "./components/testDummy.js"

const canvas = document.createElement("canvas")
document.body.appendChild(canvas)

const app = new pc.Application(canvas, {
    elementAttributes: {
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: false,
    },
    mouse: new pc.Mouse(document.body),
    keyboard: new pc.Keyboard(window),
    touch: pc.platform.touch ? new pc.TouchDevice(document.body) : null,
})
app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW)
app.setCanvasResolution(pc.RESOLUTION_AUTO)

window.addEventListener("resize", () => {
    app.resizeCanvas()
})

app.start()

app.scene.ambientLight = new pc.Color(0.7, 0.7, 0.7)

const light = new pc.Entity("Directional Light")
light.addComponent("light", {
    type: "directional",
    color: new pc.Color(1, 1, 1),
    castShadows: true,
    shadowBias: 0.2,
    shadowDistance: 100,
})
light.setEulerAngles(45, 135, 0)
app.root.addChild(light)

const floor = new pc.Entity("Floor")
floor.addComponent("render", { type: "plane" })
floor.setLocalScale(20, 1, 20)
// Create a simple material
const floorMat = new pc.StandardMaterial()
floorMat.diffuse.set(0.3, 0.3, 0.3)
floorMat.update()
floor.render.meshInstances[0].material = floorMat
app.root.addChild(floor)

const camera = new pc.Entity("MainCamera")
camera.addComponent("camera", {
    clearColor: new pc.Color(0.1, 0.1, 0.1),
})
app.root.addChild(camera)

const enemies = []
enemies.push(new TestDummy(app, new pc.Vec3(10, 0, 10)))
enemies.push(new TestDummy(app, new pc.Vec3(-10, 0, 10)))

const player = new PlayerController(app, camera, new pc.Vec3(0, 0, 0))
