<template>
  <div class="aqi-card" :style="cardBg">
    <div class="card-highlight"></div>
    <div class="aqi-header">
      <span class="aqi-title">AQI 空气质量指数</span>
      <div class="aqi-main">
        <span class="aqi-value">{{ data.aqi }}</span>
        <div class="aqi-category-wrap">
          <div class="category-dot"></div>
          <span class="aqi-category">{{ level.label }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getAqiLevel } from '../api/weather'
const props = defineProps({ data: { type: Object, required: true } })
const level = computed(() => getAqiLevel(props.data.aqi))
const cardBg = computed(() => ({
  background: `linear-gradient(180deg, ${level.value.bgTop}, ${level.value.bgBottom})`
}))
</script>

<style scoped>
.aqi-card {
  border-radius: 24px; padding: 24px; color: #fff;
  position: relative; overflow: hidden; min-height: 200px;
  animation: cardIn 0.6s cubic-bezier(0.215,0.61,0.355,1) both;
}
@keyframes cardIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
.card-highlight {
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: rgba(255,255,255,0.3);
}
.aqi-header { display: flex; flex-direction: column; gap: 12px; }
.aqi-title { font-size: 14px; letter-spacing: 1px; opacity: 0.85; }
.aqi-main { display: flex; align-items: baseline; gap: 16px; }
.aqi-value { font-size: 72px; font-weight: 700; line-height: 1; }
.aqi-category-wrap { display: flex; align-items: center; gap: 8px; }
.category-dot {
  width: 12px; height: 12px; border-radius: 50%; background: #fff;
  animation: dotPulse 1.2s cubic-bezier(0.215,0.61,0.355,1) infinite;
}
@keyframes dotPulse {
  0%,100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.4); opacity: 0.5; }
}
.aqi-category { font-size: 22px; font-weight: 700; }
</style>
