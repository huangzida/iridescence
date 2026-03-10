import { Color, Mesh, Program, Renderer, Triangle } from 'ogl'
import { defu } from 'defu'
import { meta } from '../meta'
import type { IridescenceProps } from '../types'
// @ts-ignore
import vertex from './shaders/vertex.glsl?raw'
// @ts-ignore
import fragment from './shaders/fragment.glsl?raw'

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  return new Color(r, g, b)
}

export class IridescenceEngine {
  private container: HTMLElement
  private config: IridescenceProps
  private renderer: Renderer
  private gl: any
  private mesh: Mesh
  private program: Program
  private rafId: number = 0
  private isDestroyed: boolean = false
  private isPaused: boolean = false
  private handleResize: () => void

  constructor(container: HTMLElement, config: IridescenceProps) {
    this.container = container
    this.config = defu(config, meta.defaultConfig)
    
    this.handleResize = this.resize.bind(this)

    this.init()
  }

  private init() {
    this.renderer = new Renderer({ alpha: true })
    this.gl = this.renderer.gl
    this.gl.clearColor(0, 0, 0, 0)
    this.container.appendChild(this.gl.canvas)

    const geometry = new Triangle(this.gl)
    this.program = new Program(this.gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: hexToRgb(this.config.color || '#ffffff') },
        uResolution: {
          value: new Color(this.gl.canvas.width, this.gl.canvas.height, this.gl.canvas.width / this.gl.canvas.height),
        },
        uSpeed: { value: this.config.speed },
        uScale: { value: this.config.scale },
        uIridescence: { value: this.config.iridescence },
        uGrain: { value: this.config.grain },
      },
    })

    this.mesh = new Mesh(this.gl, { geometry, program: this.program })

    window.addEventListener('resize', this.handleResize)

    this.resize()
    this.animate()
  }

  private resize() {
    if (!this.container || this.isDestroyed) return
    const dpr = window.devicePixelRatio || 1
    const width = this.container.clientWidth
    const height = this.container.clientHeight
    this.renderer.setSize(width * dpr, height * dpr)
    this.gl.canvas.style.width = `${width}px`
    this.gl.canvas.style.height = `${height}px`
    this.program.uniforms.uResolution.value.set(this.gl.canvas.width, this.gl.canvas.height, this.gl.canvas.width / this.gl.canvas.height)
  }

  updateConfig(newConfig: Partial<IridescenceProps>) {
    Object.assign(this.config, newConfig)
    
    // Update uniforms
    if (newConfig.color !== undefined) {
      this.program.uniforms.uColor.value = hexToRgb(newConfig.color)
    }
    if (newConfig.speed !== undefined) {
      this.program.uniforms.uSpeed.value = newConfig.speed
    }
    if (newConfig.scale !== undefined) {
      this.program.uniforms.uScale.value = newConfig.scale
    }
    if (newConfig.iridescence !== undefined) {
      this.program.uniforms.uIridescence.value = newConfig.iridescence
    }
    if (newConfig.grain !== undefined) {
      this.program.uniforms.uGrain.value = newConfig.grain
    }
  }

  private animate(t: number = 0) {
    if (this.isDestroyed) return
    this.rafId = requestAnimationFrame((time) => this.animate(time))
    
    if (this.isPaused) return

    this.program.uniforms.uTime.value = t * 0.001
    this.renderer.render({ scene: this.mesh })
  }

  pause() {
    this.isPaused = true
  }

  resume() {
    this.isPaused = false
  }

  destroy() {
    this.isDestroyed = true
    cancelAnimationFrame(this.rafId)
    window.removeEventListener('resize', this.handleResize)
    
    if (this.gl.canvas.parentElement) {
      this.gl.canvas.parentElement.removeChild(this.gl.canvas)
    }
    if (this.mesh) {
        this.mesh.setParent(null)
    }
    this.gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}
