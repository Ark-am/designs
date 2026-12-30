import {
  CanvasTexture,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshPhongMaterial,
  PerspectiveCamera,
  Scene,
  Shape,
  SRGBColorSpace,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { services, type Service } from './services'

// The 4 × 6 case has a printed front, moulded switch, seam, vents and a second
// printed panel on the reverse. Its graphics are drawn at print resolution.
const ink = '#fff9ed'
const font = '"Inter Tight Variable", sans-serif'

// A single small grain tile serves every print, without reading the surfaces
// back from the GPU when the user changes services.
function makeGrain() {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 64
  const ctx = tile.getContext('2d')!
  const pixels = ctx.createImageData(tile.width, tile.height)
  let seed = 142
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = Math.imul(seed, 16807) >>> 0
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = seed >>> 24
    pixels.data[i + 3] = 13
  }
  ctx.putImageData(pixels, 0, 0)
  return ctx.createPattern(tile, 'repeat')!
}

function print(
  service: Service,
  face: 'front' | 'back' | 'spine',
  material: MeshPhongMaterial,
  grain: CanvasPattern,
  scale: number,
) {
  const spine = face === 'spine'
  const w = spine ? 196 : 1000
  const h = 1500
  // Repaint the three existing canvases. WebGL needs a new texture only
  // when the print resolution changes, not when its label or color changes.
  const canvas: HTMLCanvasElement = material.map?.image ?? document.createElement('canvas')
  if (!material.map || canvas.width !== w * scale) {
    material.map?.dispose()
    canvas.width = w * scale
    canvas.height = h * scale
    material.map = new CanvasTexture(canvas)
    material.map.colorSpace = SRGBColorSpace
    material.map.anisotropy = 4
  }
  const c = canvas.getContext('2d', { alpha: false })!
  c.save()
  c.scale(scale, scale)
  const code = '0' + (services.indexOf(service) + 1)
  c.fillStyle = service.plastic
  c.fillRect(0, 0, w, h)
  const wash = c.createLinearGradient(0, 0, w * 0.45, h)
  wash.addColorStop(0, '#ffffff24')
  wash.addColorStop(0.43, '#ffffff00')
  wash.addColorStop(0.87, '#00053026')
  wash.addColorStop(1, '#00002340')
  c.fillStyle = wash
  c.fillRect(0, 0, w, h)
  const text = (
    label: string,
    x: number,
    y: number,
    size: number,
    weight = 850,
    track = -0.04,
    width = w - 178,
  ) => {
    c.font = weight + ' ' + size + 'px ' + font
    c.letterSpacing = track * size + 'px'
    c.fillStyle = ink
    c.fillText(label, x, y, width)
  }
  const slot = (x: number, y: number, width: number, height: number, radius = height / 2) => {
    c.beginPath()
    c.roundRect(x, y, width, height, radius)
    c.fill()
  }
  const notch = (x: number, y: number, width: number, height: number) => {
    c.fillStyle = '#ffffff47'
    slot(x, y + 3, width, height)
    c.fillStyle = '#000221ab'
    slot(x, y, width, height)
    c.fillStyle = '#00032299'
    slot(x + 1, y + 1, width - 2, height * 0.62)
  }
  const barcode = (x: number, y: number) => {
    c.fillStyle = ink
    for (let i = 0; i < 42; i++) {
      const width = 2 + (((i * 17) % 13) % 4) * 2
      c.fillRect(x, y, width, 65)
      x += width + 3
    }
  }
  if (spine) {
    for (let i = 0; i < 19; i++) notch(45, 123 + i * 21, 107, 10)
    c.translate(70, 1290)
    c.rotate(-Math.PI / 2)
    text('ARK-AM    /    ENGINEERING     ' + code, 0, 40, 32, 750, 0.08, 680)
  } else if (face === 'front') {
    text('</>', 82, 179, 93, 850, -0.09)
    text(code + ' / 04', 758, 158, 47, 750, 0.01)
    text('ark-am.', 69, 473, 259, 900, -0.054, 852)
    // Dark edge under the physical toggle.
    c.shadowColor = '#04062a90'
    c.shadowBlur = 26 * scale
    c.shadowOffsetY = 11 * scale
    c.fillStyle = '#0c1029'
    slot(84, 552, 366, 160)
    c.shadowColor = 'transparent'
    text(service.label[0], 80, 930, 160, 900, -0.035, 843)
    text(service.label[1], 80, 1072, 160, 900, -0.035, 843)
    c.fillStyle = ink
    c.fillRect(90, 1150, 820, 4)
    text('ATLANTA, GA', 90, 1235, 48, 760, -0.015)
    text('UNITED STATES', 90, 1283, 31, 650, 0.065)
    barcode(564, 1215)
    for (let i = 0; i < 3; i++) notch(90, 1366 + i * 24, 820, 10)
  } else {
    text('ark-am.', 80, 276, 208, 900, -0.054)
    text('SERVICE   /   ' + code, 91, 432, 40, 720, 0.08)
    text(service.name.toUpperCase(), 86, 538, 86, 900, -0.055)
    service.process.forEach(([step], i) => {
      c.fillStyle = '#ffffff94'
      c.fillRect(90, 638 + i * 132, 820, 3)
      text('0' + (i + 1), 90, 724 + i * 132, 40, 650, 0)
      text(step, 216, 724 + i * 132, 67, 760, -0.04, 685)
    })
    text('WWW.ARK-AM.COM', 90, 1190, 42, 720, 0.04)
    barcode(90, 1265)
    for (let i = 0; i < 13; i++) notch(625 + i * 22, 1258, 11, 83)
  }

  c.restore()
  c.save()
  c.globalCompositeOperation = 'overlay'
  c.fillStyle = grain
  c.fillRect(0, 0, canvas.width, canvas.height)
  c.restore()
  material.map.needsUpdate = true
}

function pill(width: number, height: number, depth: number, bevel: number) {
  const half = (width - height) / 2
  const r = height / 2 - bevel
  const s = new Shape()
  s.absarc(-half, 0, r, Math.PI / 2, Math.PI * 1.5, false)
  s.absarc(half, 0, r, -Math.PI / 2, Math.PI / 2, false)
  return new ExtrudeGeometry(s, {
    depth,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    curveSegments: 16,
  })
}

export function createCartridge(canvas: HTMLCanvasElement) {
  const grain = makeGrain()
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  const scene = new Scene()
  const camera = new PerspectiveCamera(28, 1, 0.1, 60)
  camera.position.z = 16.5
  const group = new Group()
  scene.add(group)
  function add(geometry: BufferGeometry, material: Material | Material[], x = 0, y = 0, z = 0) {
    // RoundedBoxGeometry creates one draw group per face. Combine consecutive
    // faces of the case that use the same plastic into a single draw call.
    if (Array.isArray(material)) {
      const groups = geometry.groups
      for (let i = groups.length - 1; i > 0; i--) {
        if (material[i] === material[i - 1]) {
          groups[i - 1].count += groups[i].count
          groups.splice(i, 1)
        }
      }
    }
    const mesh = new Mesh(geometry, material)
    mesh.position.set(x, y, z)
    group.add(mesh)
    return mesh
  }
  const plastic = (color: string, shine = 0x18181e) =>
    new MeshPhongMaterial({ color, shininess: 36, specular: shine })
  const liner = plastic('#141321')
  const body = plastic('#ffffff')
  const front = plastic('#ffffff', 0x0b0b0d)
  const reverse = plastic('#ffffff', 0x10101a)
  const spine = plastic('#ffffff')
  const rear = plastic('#ffffff')
  add(new RoundedBoxGeometry(4, 6, 0.8, 6, 0.235), [spine, spine, body, body, front, body], 0, 0, 0.145)
  add(new RoundedBoxGeometry(3.93, 5.93, 0.18, 4, 0.09), liner, 0, 0, -0.215)
  add(
    new RoundedBoxGeometry(3.997, 5.997, 0.43, 6, 0.205),
    [rear, rear, rear, rear, rear, reverse],
    0,
    0,
    -0.36,
  )
  add(pill(1.43, 0.608, 0.018, 0.025), liner, -0.927, 0.475, 0.55)
  add(pill(1.35, 0.53, 0.011, 0.015), plastic('#070716'), -0.927, 0.475, 0.579)
  const buttonBase = add(pill(0.523, 0.523, 0.062, 0.025), plastic('#171623'), -0.529, 0.462, 0.604)
  const button = add(pill(0.506, 0.506, 0.078, 0.033), plastic('#fff7e5', 0x33302b), -0.525, 0.484, 0.655)
  const keyLight = new DirectionalLight('#fffaff', 2.36)
  keyLight.position.set(-3, 5, 6)
  const rim = new DirectionalLight('#c4d6ff', 2.8)
  rim.position.set(3, 5, -4)
  const fill = new DirectionalLight('#fff5ec', 0.5)
  fill.position.set(-1, -0.8, 4)
  scene.add(new HemisphereLight('#fffaff', '#b4b2d0', 1.13), keyLight, rim, fill)
  let current = -1
  let size = 0
  let printScale = 0
  let disposed = false
  function draw(index: number, x: number, y: number, z: number, knob: number, width: number) {
    if (disposed) return
    const buttonX = -0.525 - knob * 0.8
    const rotation = group.rotation
    if (
      current === index &&
      size === width &&
      button.position.x === buttonX &&
      rotation.x === x &&
      rotation.y === y &&
      rotation.z === z
    )
      return
    // The face covers about half the render width. Keep extra resolution
    // for tilted text and upgrade once if a small viewport grows.
    const scale = Math.max(printScale, width <= 1050 ? 0.75 : 1)
    if (index !== current || scale !== printScale) {
      const service = services[index]
      body.color.set(service.plastic)
      rear.color.copy(body.color).multiplyScalar(0.74)
      liner.color.copy(body.color).multiplyScalar(0.036)
      print(service, 'front', front, grain, scale)
      print(service, 'back', reverse, grain, scale)
      print(service, 'spine', spine, grain, scale)
      printScale = scale
      current = index
    }
    if (size !== width) {
      size = width
      renderer.setSize(size, size, false)
    }
    button.position.x = buttonBase.position.x = buttonX
    rotation.set(x, y, z, 'ZXY')
    renderer.render(scene, camera)
  }
  function dispose() {
    if (disposed) return
    disposed = true
    const materials = new Set<MeshPhongMaterial>()
    for (const child of group.children) {
      if (!(child instanceof Mesh)) continue
      child.geometry.dispose()
      for (const mat of Array.isArray(child.material) ? child.material : [child.material]) {
        materials.add(mat)
      }
    }
    for (const mat of materials) {
      if (mat.map) {
        mat.map.dispose()
        mat.map.image.width = mat.map.image.height = 0
        mat.map = null
      }
      mat.dispose()
    }
    group.clear()
    scene.clear()
    renderer.dispose()
    canvas.width = canvas.height = 1
  }
  return { draw, dispose }
}
