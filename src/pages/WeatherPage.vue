<template>
  <div class="weather-page">
    <!-- 装饰光斑 -->
    <div class="deco-spot spot1"></div>
    <div class="deco-spot spot2"></div>
    <div class="deco-spot spot3"></div>

    <div v-if="now" class="main-card" :style="cardBg">
      <!-- 顶部高光 -->
      <div class="card-highlight"></div>

      <div class="city-name">{{ cityName || '未知城市' }}</div>

      <div class="icon-area">
        <div class="pulse-halo"></div>
        <WeatherIcon :iconCode="now.icon" :isDay="isDay" :size="120" />
      </div>

      <div class="temp-area">
        <span class="temperature">{{ now.temp }}</span>
        <span class="temp-unit">°C</span>
      </div>

      <div class="weather-text">{{ now.text }}</div>
      <div class="feels-like">体感温度 {{ now.feelsLike }}°C</div>

      <div class="card-divider"></div>

      <div class="metrics-row">
        <div class="metric" v-for="(m, i) in metrics" :key="m.label"
          :style="{ animationDelay: (i * 120) + 'ms' }">
          <span class="metric-value">{{ m.value }}</span>
          <span class="metric-label">{{ m.label }}</span>
        </div>
      </div>
    </div>

    <!-- 副卡片：气压/能见度/降水量 -->
    <div v-if="now" class="sub-card">
      <div class="card-highlight"></div>
      <div class="sub-metrics">
        <div class="sub-item">
          <span class="sub-label">气压</span>
          <span class="sub-value">{{ now.pressure }} <small>hPa</small></span>
        </div>
        <div class="sub-item">
          <span class="sub-label">能见度</span>
          <span class="sub-value">{{ now.vis }} <small>km</small></span>
        </div>
        <div class="sub-item">
          <span class="sub-label">降水量</span>
          <span class="sub-value">{{ now.precip }} <small>mm</small></span>
        </div>
      </div>
    </div>

    <div v-else-if="loading" class="loading-state">
      <div class="pulse-ring"></div>
      <p class="loading-text">正在获取天气数据...</p>
    </div>
    <div v-else class="empty-state">
      <p class="empty-title">搜索城市开始查看天气</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import WeatherIcon from '../components/WeatherIcon.vue'
import { getWeatherGradient } from '../api/weather'

const props = defineProps({
  now: { type: Object, default: null },
  loading: { type: Boolean, default: false },
  isDay: { type: Boolean, default: true },
  cityName: { type: String, default: '' }
})

const cardBg = computed(() => {
  if (!props.now) return {}
  const g = getWeatherGradient(props.now.icon, props.isDay)
  return { background: `linear-gradient(180deg, ${g.from}, ${g.to})` }
})

const metrics = computed(() => {
  if (!props.now) return []
  return [
    { label: '湿度', value: props.now.humidity + '%' },
    { label: '风速', value: props.now.windSpeed + ' km/h' },
    { label: '能见度', value: props.now.vis + ' km' },
  ]
})
</script>

<style scoped>
.weather-page {
  padding: 16px; position: relative; overflow: hidden; min-height: 100%;
}
.deco-spot {
  position: absolute; border-radius: 50%; pointer-events: none;
}
.spot1 {
  width: 180px; height: 180px; top: -60px; right: -40px;
  background: rgba(255,255,255,0.06);
  animation: drift1 7s ease-in-out infinite alternate;
}
.spot2 {
  width: 120px; height: 120px; bottom: 80px; left: -30px;
  background: rgba(255,255,255,0.04);
  animation: drift2 8s ease-in-out infinite alternate;
}
.spot3 {
  width: 80px; height: 80px; top: 200px; left: -20px;
  background: rgba(255,255,255,0.05);
  animation: drift3 6s ease-in-out infinite alternate;
}
@keyframes drift1 { from { transform: translate(0,0); } to { transform: translate(-20px, 15px); } }
@keyframes drift2 { from { transform: translate(0,0); } to { transform: translate(15px, -20px); } }
@keyframes drift3 { from { transform: translate(0,0); } to { transform: translate(12px, 0); } }

.main-card {
  width: 100%; min-height: 380px; border-radius: 24px;
  padding: 24px; position: relative; overflow: hidden;
  animation: cardIn 0.6s cubic-bezier(0.215,0.61,0.355,1) both;
  transition: background 0.8s ease;
}
@keyframes cardIn {
  from { opacity: 0; transform: scale(0.92) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.card-highlight {
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: rgba(255,255,255,0.25); pointer-events: none;
}
.city-name {
  font-size: 17px; font-weight: 700; color: rgba(255,255,255,0.9);
  margin-top: 0; margin-bottom: 0;
}
.icon-area {
  display: flex; align-items: center; justify-content: center;
  margin-top: 24px; position: relative; height: 120px;
}
.pulse-halo {
  position: absolute; width: 100px; height: 100px; border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.12);
  animation: haloPulse 1.8s cubic-bezier(0.215,0.61,0.355,1) infinite;
}
@keyframes haloPulse {
  0% { transform: scale(1); opacity: 0.12; }
  50% { transform: scale(1.6); opacity: 0; }
  100% { transform: scale(1); opacity: 0.12; }
}
.temp-area { margin-top: 20px; text-align: center; }
.temperature {
  font-size: 72px; font-weight: 700; color: #fff; line-height: 1;
}
.temp-unit { font-size: 28px; color: rgba(255,255,255,0.8); vertical-align: super; }
.weather-text {
  text-align: center; font-size: 18px; color: rgba(255,255,255,0.85);
  margin-top: 8px; letter-spacing: 2px;
}
.feels-like {
  text-align: center; font-size: 13px; color: rgba(255,255,255,0.6);
  margin-top: 4px;
}
.card-divider {
  width: calc(100% - 40px); margin: 20px auto 0;
  height: 1px; background: rgba(255,255,255,0.15);
}
.metrics-row {
  display: flex; justify-content: space-around; margin-top: 16px;
}
.metric {
  text-align: center; opacity: 0; transform: translateY(10px);
  animation: metricIn 0.4s cubic-bezier(0.215,0.61,0.355,1) forwards;
}
@keyframes metricIn { to { opacity: 1; transform: translateY(0); } }
.metric-value { display: block; font-size: 20px; font-weight: 700; color: #fff; }
.metric-label { display: block; font-size: 11px; color: rgba(255,255,255,0.6); letter-spacing: 1px; margin-top: 2px; }

/* 副卡片 */
.sub-card {
  width: 100%; min-height: 92px; border-radius: 18px; margin-top: 16px;
  background: var(--card-frosted); position: relative; overflow: hidden;
  border: 1px solid var(--border);
  animation: subCardIn 0.5s cubic-bezier(0.215,0.61,0.355,1) 0.2s both;
}
@keyframes subCardIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.sub-card .card-highlight {
  background: var(--top-highlight);
}
.sub-metrics {
  display: flex; justify-content: space-around; padding: 16px 20px;
}
.sub-item { text-align: center; }
.sub-label { display: block; font-size: 12px; color: var(--text-dim); letter-spacing: 1px; }
.sub-value { display: block; font-size: 24px; font-weight: 700; color: var(--text); margin-top: 4px; }
.sub-value small { font-size: 13px; font-weight: 400; color: var(--text-dim); }

/* 加载/空状态 */
.loading-state, .empty-state {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  min-height: 300px;
}
.loading-text { font-size: 14px; color: var(--text-dim); margin-top: 16px; }
.empty-title { font-size: 18px; font-weight: 700; color: var(--text-dim); }
.pulse-ring {
  width: 60px; height: 60px; border-radius: 50%;
  border: 3px solid var(--border);
  animation: ringPulse 2s cubic-bezier(0.215,0.61,0.355,1) infinite;
}
@keyframes ringPulse {
  0% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.5); opacity: 0; }
  100% { transform: scale(1); opacity: 0.6; }
}
</style>
