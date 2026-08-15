<template>
  <canvas ref="canvas" :width="width" :height="height"></canvas>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
const props = defineProps({ data: { type: Array, default: () => [] }, width: { type: Number, default: 400 }, height: { type: Number, default: 160 } })
const canvas = ref(null)

function draw() {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx || !props.data.length) return
  const w = props.width, h = props.height
  const pad = { top: 20, bottom: 30, left: 35, right: 15 }
  const cw = w - pad.left - pad.right, ch = h - pad.top - pad.bottom
  ctx.clearRect(0, 0, w, h)
  const highs = props.data.map(d => parseInt(d.tempMax)), lows = props.data.map(d => parseInt(d.tempMin))
  const all = [...highs, ...lows], minT = Math.min(...all) - 2, maxT = Math.max(...all) + 2, range = maxT - minT || 1
  const xStep = cw / (props.data.length - 1 || 1)
  const yPos = t => pad.top + ch - ((t - minT) / range) * ch
  const xPos = i => pad.left + i * xStep
  ctx.strokeStyle = 'rgba(128,128,128,0.15)'; ctx.lineWidth = 1
  for (let t = Math.ceil(minT); t <= Math.floor(maxT); t += 5) {
    const y = yPos(t); ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(w - pad.right, y); ctx.stroke()
    ctx.fillStyle = 'rgba(128,128,128,0.5)'; ctx.font = '11px sans-serif'; ctx.textAlign = 'right'; ctx.fillText(t + '\u00b0', pad.left - 6, y + 4)
  }
  ctx.fillStyle = 'rgba(128,128,128,0.6)'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center'
  props.data.forEach((d, i) => ctx.fillText(d.fxDate?.slice(5) || '', xPos(i), h - 8))
  drawLine(ctx, highs.map((t, i) => ({ x: xPos(i), y: yPos(t) })), '#ff6b6b', 'rgba(255,107,107,0.15)')
  drawLine(ctx, lows.map((t, i) => ({ x: xPos(i), y: yPos(t) })), '#4facfe', 'rgba(79,172,254,0.15)')
}

function drawLine(ctx, points, color, fillColor) {
  if (points.length < 2) return
  ctx.beginPath(); ctx.moveTo(points[0].x, points[0].y)
  for (let i = 1; i < points.length; i++) {
    const xc = (points[i-1].x + points[i].x) / 2, yc = (points[i-1].y + points[i].y) / 2
    ctx.quadraticCurveTo(points[i-1].x, points[i-1].y, xc, yc)
  }
  ctx.lineTo(points[points.length-1].x, points[points.length-1].y)
  ctx.lineTo(points[points.length-1].x, props.height - 30); ctx.lineTo(points[0].x, props.height - 30)
  ctx.closePath(); ctx.fillStyle = fillColor; ctx.fill()
  ctx.beginPath(); ctx.moveTo(points[0].x, points[0].y)
  for (let i = 1; i < points.length; i++) {
    const xc = (points[i-1].x + points[i].x) / 2, yc = (points[i-1].y + points[i].y) / 2
    ctx.quadraticCurveTo(points[i-1].x, points[i-1].y, xc, yc)
  }
  ctx.lineTo(points[points.length-1].x, points[points.length-1].y)
  ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.stroke()
  points.forEach(p => {
    ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill()
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke()
  })
}

onMounted(draw)
watch(() => props.data, draw, { deep: true })
</script>
