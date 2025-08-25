"use client"

import { useEffect, useRef } from "react"

interface Neuron {
  x: number
  y: number
  connections: number[]
  pulse: number
  pulseDirection: number
  charge: number
  chargeDirection: number
}

interface Connection {
  from: number
  to: number
  activity: number
  activityDirection: number
  voltage: number
  sparkles: Array<{ x: number; y: number; life: number }>
}

export default function NeuronBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const neuronsRef = useRef<Neuron[]>([])
  const connectionsRef = useRef<Connection[]>([])
  const animationRef = useRef<number>()
  const burstStateRef = useRef({ active: false, intensity: 0, duration: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const initializeNeurons = () => {
      const neurons: Neuron[] = []
      const neuronCount = 60 // More neurons for electrifying effect

      for (let i = 0; i < neuronCount; i++) {
        neurons.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          connections: [],
          pulse: Math.random(),
          pulseDirection: 1,
          charge: Math.random(),
          chargeDirection: Math.random() > 0.5 ? 1 : -1,
        })
      }

      const connections: Connection[] = []
      for (let i = 0; i < neurons.length; i++) {
        for (let j = i + 1; j < neurons.length; j++) {
          const dx = neurons[i].x - neurons[j].x
          const dy = neurons[i].y - neurons[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 250 && Math.random() > 0.4) {
            neurons[i].connections.push(j)
            neurons[j].connections.push(i)
            connections.push({
              from: i,
              to: j,
              activity: Math.random(),
              activityDirection: Math.random() > 0.5 ? 1 : -1,
              voltage: Math.random(),
              sparkles: [],
            })
          }
        }
      }

      neuronsRef.current = neurons
      connectionsRef.current = connections
    }

    initializeNeurons()

    const animate = () => {
      const burst = burstStateRef.current
      if (burst.active) {
        burst.duration += 16.67 // ~60fps
        burst.intensity = Math.sin((burst.duration / 2000) * Math.PI) // 2 second burst

        if (burst.duration >= 2000) {
          burst.active = false
          burst.intensity = 0
          burst.duration = 0
        }

        // Dramatic burst background
        ctx.fillStyle = `rgba(0, 50, 100, ${0.1 + burst.intensity * 0.3})`
      } else {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      }
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const neurons = neuronsRef.current
      const connections = connectionsRef.current

      connections.forEach((connection) => {
        const fromNeuron = neurons[connection.from]
        const toNeuron = neurons[connection.to]

        const burstMultiplier = burst.active ? 1 + burst.intensity * 3 : 1
        connection.activity += connection.activityDirection * 0.04 * burstMultiplier
        connection.voltage += 0.1 * burstMultiplier

        if (connection.activity >= 1 || connection.activity <= 0) {
          connection.activityDirection *= -1
        }

        const segments = 8
        const baseAlpha = 0.3 + connection.activity * 0.7
        const burstAlpha = burst.active ? baseAlpha + burst.intensity * 0.5 : baseAlpha

        ctx.strokeStyle = `rgba(0, 255, 255, ${Math.min(burstAlpha, 1)})`
        ctx.lineWidth = (1 + connection.activity * 3) * (burst.active ? 1 + burst.intensity : 1)
        ctx.shadowColor = burst.active ? "white" : "cyan"
        ctx.shadowBlur = (10 + connection.activity * 20) * (burst.active ? 1 + burst.intensity * 2 : 1)

        ctx.beginPath()
        ctx.moveTo(fromNeuron.x, fromNeuron.y)

        for (let i = 1; i < segments; i++) {
          const t = i / segments
          const x = fromNeuron.x + (toNeuron.x - fromNeuron.x) * t
          const y = fromNeuron.y + (toNeuron.y - fromNeuron.y) * t

          const zigzag = Math.sin(connection.voltage + t * 10) * (connection.activity * 15)
          const perpX =
            -(toNeuron.y - fromNeuron.y) /
            Math.sqrt((toNeuron.x - fromNeuron.x) ** 2 + (toNeuron.y - fromNeuron.y) ** 2)
          const perpY =
            (toNeuron.x - fromNeuron.x) / Math.sqrt((toNeuron.x - fromNeuron.x) ** 2 + (toNeuron.y - fromNeuron.y) ** 2)

          ctx.lineTo(x + perpX * zigzag, y + perpY * zigzag)
        }

        ctx.lineTo(toNeuron.x, toNeuron.y)
        ctx.stroke()
        ctx.shadowBlur = 0

        const sparkleChance = burst.active ? 0.3 : 0.7
        if (connection.activity > 0.8 && Math.random() > sparkleChance) {
          const sparkleCount = burst.active ? 3 + Math.floor(burst.intensity * 5) : 1
          for (let i = 0; i < sparkleCount; i++) {
            connection.sparkles.push({
              x: fromNeuron.x + (toNeuron.x - fromNeuron.x) * Math.random(),
              y: fromNeuron.y + (toNeuron.y - fromNeuron.y) * Math.random(),
              life: burst.active ? 1.5 : 1.0,
            })
          }
        }

        connection.sparkles = connection.sparkles.filter((sparkle) => {
          sparkle.life -= 0.05
          if (sparkle.life > 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${sparkle.life})`
            ctx.shadowColor = "white"
            ctx.shadowBlur = 15
            ctx.beginPath()
            ctx.arc(sparkle.x, sparkle.y, 2 * sparkle.life, 0, Math.PI * 2)
            ctx.fill()
            ctx.shadowBlur = 0
            return true
          }
          return false
        })
      })

      neurons.forEach((neuron) => {
        const burstMultiplier = burst.active ? 1 + burst.intensity * 2 : 1
        neuron.pulse += neuron.pulseDirection * 0.05 * burstMultiplier
        neuron.charge += neuron.chargeDirection * 0.08 * burstMultiplier

        if (neuron.pulse >= 1 || neuron.pulse <= 0.2) {
          neuron.pulseDirection *= -1
        }
        if (neuron.charge >= 1 || neuron.charge <= 0) {
          neuron.chargeDirection *= -1
        }

        const baseRadius = 3 + neuron.pulse * 8
        const radius = burst.active ? baseRadius * (1 + burst.intensity * 0.8) : baseRadius
        const baseAlpha = 0.4 + neuron.pulse * 0.6
        const alpha = burst.active ? Math.min(baseAlpha + burst.intensity * 0.4, 1) : baseAlpha

        const colors = [
          `rgba(0, 255, 255, ${alpha * 0.3})`,
          `rgba(255, 0, 255, ${alpha * 0.2})`,
          `rgba(255, 255, 0, ${alpha * 0.1})`,
        ]

        colors.forEach((color, index) => {
          const auraRadius = radius * (3 - index)
          const gradient = ctx.createRadialGradient(neuron.x, neuron.y, 0, neuron.x, neuron.y, auraRadius)
          gradient.addColorStop(0, color)
          gradient.addColorStop(1, "rgba(0, 0, 0, 0)")

          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(neuron.x, neuron.y, auraRadius, 0, Math.PI * 2)
          ctx.fill()
        })

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
        ctx.shadowColor = burst.active ? "white" : "cyan"
        ctx.shadowBlur = 20 * (burst.active ? 1 + burst.intensity * 2 : 1)
        ctx.beginPath()
        ctx.arc(neuron.x, neuron.y, radius * 0.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0

        const lightningChance = burst.active ? 0.8 : 0.95
        const lightningCount = burst.active ? 8 + Math.floor(burst.intensity * 12) : 5

        if (neuron.charge > 0.9 && Math.random() > lightningChance) {
          for (let i = 0; i < lightningCount; i++) {
            const angle = (Math.PI * 2 * i) / lightningCount
            const length = (20 + Math.random() * 30) * (burst.active ? 1 + burst.intensity : 1)
            const endX = neuron.x + Math.cos(angle) * length
            const endY = neuron.y + Math.sin(angle) * length

            ctx.strokeStyle = `rgba(255, 255, 255, ${Math.random() * 0.8 + (burst.active ? burst.intensity * 0.5 : 0)})`
            ctx.lineWidth = (1 + Math.random() * 2) * (burst.active ? 1 + burst.intensity : 1)
            ctx.shadowColor = "white"
            ctx.shadowBlur = 10 * (burst.active ? 1 + burst.intensity * 2 : 1)
            ctx.beginPath()
            ctx.moveTo(neuron.x, neuron.y)
            ctx.lineTo(endX, endY)
            ctx.stroke()
            ctx.shadowBlur = 0
          }
        }
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    const handleNeuronBurst = () => {
      burstStateRef.current = { active: true, intensity: 0, duration: 0 }
    }

    window.addEventListener("neuron-burst", handleNeuronBurst)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("neuron-burst", handleNeuronBurst)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.8 }} />
}
