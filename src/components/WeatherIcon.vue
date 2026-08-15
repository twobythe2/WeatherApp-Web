<template>
  <canvas ref="canvas" :width="size" :height="size"></canvas>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const props = defineProps({
  iconCode: { type: [String, Number], default: '100' },
  isDay: { type: Boolean, default: true },
  size: { type: Number, default: 96 }
})

const canvas = ref(null)
let animFrame = null
let phase = 0

function draw() {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx) return
  const s = props.size
  const cx = s / 2, cy = s / 2
  ctx.clearRect(0, 0, s, s)
  phase += 0.03
  const code = parseInt(props.iconCode)

  if (code === 100 && props.isDay) drawSun(ctx, cx, cy, s)
  else if (code === 100 && !props.isDay) drawMoon(ctx, cx, cy, s)
  else if (code >= 101 && code <= 104) drawCloud(ctx, cx, cy, s, code === 101 && props.isDay)
  else if (code >= 300 && code <= 399) drawRain(ctx, cx, cy, s)
  else if (code >= 400 && code <= 499) drawSnow(ctx, cx, cy, s)
  else if (code >= 500 && code <= 515) drawRainSnow(ctx, cx, cy, s)
  else if (code === 900 || code === 901) drawThunder(ctx, cx, cy, s)
  else if (code >= 900) drawFog(ctx, cx, cy, s)
  else drawSun(ctx, cx, cy, s)

  animFrame = requestAnimationFrame(draw)
}

function drawSun(ctx, cx, cy, s) {
  const r = s * 0.22
  const glow = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 2.5)
  glow.addColorStop(0, 'rgba(255,200,50,0.4)')
  glow.addColorStop(1, 'rgba(255,200,50,0)')
  ctx.fillStyle = glow
  ctx.beginPath(); ctx.arc(cx, cy, r * 2.5, 0, Math.PI * 2); ctx.fill()
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(phase * 0.5)
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2
    const len = r * 1.6 + Math.sin(phase * 2 + i) * r * 0.2
    ctx.beginPath()
    ctx.moveTo(Math.cos(angle) * r * 1.1, Math.sin(angle) * r * 1.1)
    ctx.lineTo(Math.cos(angle) * len, Math.sin(angle) * len)
    ctx.strokeStyle = 'rgba(255,200,50,0.6)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.stroke()
  }
  ctx.restore()
  const sunGrad = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.2, 0, cx, cy, r)
  sunGrad.addColorStop(0, '#fff7a0'); sunGrad.addColorStop(0.7, '#ffd700'); sunGrad.addColorStop(1, '#ff8c00')
  ctx.fillStyle = sunGrad
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill()
}

function drawMoon(ctx, cx, cy, s) {
  const r = s * 0.25
  for (let i = 0; i < 8; i++) {
    const sx = (Math.sin(i * 2.3 + phase * 0.3) * 0.4 + 0.5) * s
    const sy = (Math.cos(i * 1.7 + phase * 0.2) * 0.4 + 0.5) * s
    const alpha = 0.3 + Math.sin(phase * 3 + i) * 0.3
    ctx.fillStyle = `rgba(255,255,255,${alpha})`
    ctx.beginPath(); ctx.arc(sx, sy, 1.5, 0, Math.PI * 2); ctx.fill()
  }
  ctx.fillStyle = '#f5f0c1'
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#0c1445'
  ctx.beginPath(); ctx.arc(cx + r * 0.35, cy - r * 0.1, r * 0.85, 0, Math.PI * 2); ctx.fill()
}

function drawCloud(ctx, cx, cy, s, showSun) {
  if (showSun) drawSun(ctx, cx - s * 0.15, cy - s * 0.15, s * 0.5)
  const floatY = Math.sin(phase) * 3
  ctx.fillStyle = showSun ? 'rgba(255,255,255,0.9)' : 'rgba(200,200,210,0.9)'
  ctx.beginPath()
  ctx.arc(cx - s * 0.12, cy + floatY, s * 0.18, 0, Math.PI * 2)
  ctx.arc(cx + s * 0.08, cy + floatY - s * 0.05, s * 0.22, 0, Math.PI * 2)
  ctx.arc(cx + s * 0.25, cy + floatY, s * 0.16, 0, Math.PI * 2)
  ctx.arc(cx + s * 0.1, cy + floatY + s * 0.08, s * 0.2, 0, Math.PI * 2)
  ctx.fill()
}

function drawRain(ctx, cx, cy, s) {
  drawCloud(ctx, cx, cy - s * 0.1, s, false)
  for (let i = 0; i < 5; i++) {
    const dx = cx - s * 0.15 + i * s * 0.08
    const dy = ((cy + s * 0.1 + phase * 30 + i * 20) % (s * 0.35)) + cy - s * 0.05
    ctx.strokeStyle = 'rgba(100,180,255,0.7)'; ctx.lineWidth = 2; ctx.lineCap = 'round'
    ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx - 2, dy + 8); ctx.stroke()
  }
}

function drawSnow(ctx, cx, cy, s) {
  drawCloud(ctx, cx, cy - s * 0.1, s, false)
  for (let i = 0; i < 6; i++) {
    const dx = cx - s * 0.15 + i * s * 0.07 + Math.sin(phase + i) * 3
    const dy = ((cy + s * 0.1 + phase * 15 + i * 18) % (s * 0.35)) + cy - s * 0.05
    ctx.fillStyle = 'rgba(255,255,255,0.9)'
    ctx.beginPath(); ctx.arc(dx, dy, 2.5, 0, Math.PI * 2); ctx.fill()
  }
}

function drawRainSnow(ctx, cx, cy, s) {
  drawCloud(ctx, cx, cy - s * 0.1, s, false)
  for (let i = 0; i < 3; i++) {
    const dx = cx - s * 0.1 + i * s * 0.1
    const dy = ((cy + phase * 25 + i * 22) % (s * 0.3)) + cy
    ctx.strokeStyle = 'rgba(100,180,255,0.7)'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx - 2, dy + 8); ctx.stroke()
  }
  for (let i = 0; i < 3; i++) {
    const dx = cx - s * 0.05 + i * s * 0.1 + Math.sin(phase + i) * 2
    const dy = ((cy + phase * 12 + i * 20) % (s * 0.3)) + cy + s * 0.05
    ctx.fillStyle = 'rgba(255,255,255,0.9)'
    ctx.beginPath(); ctx.arc(dx, dy, 2, 0, Math.PI * 2); ctx.fill()
  }
}

function drawThunder(ctx, cx, cy, s) {
  drawCloud(ctx, cx, cy - s * 0.15, s, false)
  const flash = Math.sin(phase * 5) > 0.7 ? 0.9 : 0.3
  ctx.strokeStyle = `rgba(255,255,100,${flash})`; ctx.lineWidth = 3; ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(cx + s * 0.05, cy)
  ctx.lineTo(cx - s * 0.05, cy + s * 0.15)
  ctx.lineTo(cx + s * 0.02, cy + s * 0.15)
  ctx.lineTo(cx - s * 0.08, cy + s * 0.3)
  ctx.stroke()
}

function drawFog(ctx, cx, cy, s) {
  for (let i = 0; i < 5; i++) {
    const y = cy - s * 0.1 + i * s * 0.07
    const alpha = 0.3 + Math.sin(phase + i * 0.5) * 0.15
    const offset = Math.sin(phase * 0.5 + i) * 5
    ctx.strokeStyle = `rgba(180,180,190,${alpha})`; ctx.lineWidth = 3; ctx.lineCap = 'round'
    ctx.beginPath(); ctx.moveTo(cx - s * 0.25 + offset, y); ctx.lineTo(cx + s * 0.25 + offset, y); ctx.stroke()
  }
}

onMounted(() => { draw() })
watch(() => [props.iconCode, props.isDay, props.size], () => {
  if (animFrame) cancelAnimationFrame(animFrame)
  phase = 0; draw()
})
</script>
