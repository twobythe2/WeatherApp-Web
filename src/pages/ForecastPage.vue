<template>
  <div class="forecast-page">
    <!-- 温度趋势图 -->
    <div class="trend-card">
      <div class="trend-title">
        <div class="accent-bar"></div>
        <span>温度趋势</span>
      </div>
      <TempChart :data="forecast" :width="chartWidth" :height="160" />
    </div>

    <!-- 7日预报列表 -->
    <div class="section-title">
      <div class="accent-bar"></div>
      <span>7日预报</span>
    </div>
    <div class="forecast-list">
      <div v-for="(day, i) in forecast" :key="day.fxDate" class="forecast-item"
        :style="{ animationDelay: (i * 80) + 'ms' }">
        <div class="left-bar"></div>
        <div class="day-info">
          <span class="day-date">{{ formatDate(day.fxDate) }}</span>
          <span class="day-weekday">{{ formatWeekday(day.fxDate) }}</span>
        </div>
        <div class="day-icon-wrap">
          <WeatherIcon :iconCode="day.iconDay" :isDay="true" :size="36" />
        </div>
        <div class="day-texts">
          <span class="day-text-day">{{ day.textDay }}</span>
          <span class="day-text-night">{{ day.textNight }}</span>
        </div>
        <div class="temp-bar-wrap">
          <div class="temp-bar-track">
            <div class="temp-bar-fill" :style="tempBarStyle(day)"></div>
          </div>
        </div>
        <span class="temp-min">{{ day.tempMin }}°</span>
        <span class="temp-max">{{ day.tempMax }}°</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import WeatherIcon from '../components/WeatherIcon.vue'
import TempChart from '../components/TempChart.vue'

const props = defineProps({ forecast: { type: Array, default: () => [] } })
const chartWidth = computed(() => Math.min(440, window.innerWidth - 72))

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getMonth()+1}/${d.getDate()}`
}
function formatWeekday(dateStr) {
  if (!dateStr) return ''
  const days = ['周日','周一','周二','周三','周四','周五','周六']
  return days[new Date(dateStr).getDay()]
}
function tempBarStyle(day) {
  const all = props.forecast.map(d => [parseInt(d.tempMin), parseInt(d.tempMax)]).flat()
  const min = Math.min(...all), max = Math.max(...all), range = max - min || 1
  const low = parseInt(day.tempMin), high = parseInt(day.tempMax)
  const left = ((low - min) / range) * 100
  const width = Math.max(((high - low) / range) * 100, 8)
  return {
    left: left + '%', width: width + '%',
    background: 'linear-gradient(90deg, var(--temp-bar-from), var(--temp-bar-to))'
  }
}
</script>

<style scoped>
.forecast-page { padding: 12px 12px 20px; }
.trend-card {
  background: linear-gradient(90deg, var(--trend-card-from), var(--trend-card-to));
  border-radius: 20px; padding: 12px; margin-bottom: 16px;
  border: 1px solid var(--border);
  animation: fadeUp 0.6s cubic-bezier(0.215,0.61,0.355,1) both;
}
@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.trend-title {
  display: flex; align-items: center; gap: 8px;
  font-size: 15px; font-weight: 700; color: var(--text); margin-bottom: 8px;
}
.accent-bar {
  width: 4px; height: 20px; border-radius: 2px; flex-shrink: 0;
  background: linear-gradient(180deg, #4A90D9, #7B61FF);
}
.section-title {
  display: flex; align-items: center; gap: 8px;
  font-size: 15px; font-weight: 700; color: var(--text);
  height: 40px; margin-bottom: 4px;
}
.section-title .accent-bar { height: 18px; }
.forecast-list { display: flex; flex-direction: column; gap: 8px; }
.forecast-item {
  display: flex; align-items: center; gap: 6px;
  height: 82px; padding: 0 16px 0 18px;
  background: linear-gradient(90deg, var(--forecast-row-from), var(--forecast-row-to));
  border-radius: 16px; border: 1px solid var(--border);
  animation: slideIn 0.4s cubic-bezier(0.215,0.61,0.355,1) both;
  position: relative; overflow: hidden;
}
@keyframes slideIn { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: translateX(0); } }
.left-bar {
  width: 4px; height: calc(100% - 20px); border-radius: 2px; flex-shrink: 0;
  background: linear-gradient(180deg, var(--left-bar-from), var(--left-bar-to));
  position: absolute; left: 6px; top: 10px;
}
.day-info { display: flex; flex-direction: column; min-width: 48px; margin-left: 8px; }
.day-date { font-size: 15px; font-weight: 700; color: var(--text); }
.day-weekday { font-size: 10px; color: var(--text-dim); }
.day-icon-wrap { width: 36px; height: 36px; flex-shrink: 0; }
.day-texts { display: flex; flex-direction: column; min-width: 52px; }
.day-text-day { font-size: 14px; font-weight: 700; color: var(--text); }
.day-text-night { font-size: 11px; color: var(--text-dim); }
.temp-bar-wrap { flex: 1; padding: 0 8px; }
.temp-bar-track {
  height: 6px; border-radius: 3px; background: var(--temp-bar-track);
  position: relative; overflow: hidden;
}
.temp-bar-fill { position: absolute; height: 100%; border-radius: 3px; }
.temp-min { font-size: 14px; color: var(--min-temp); min-width: 36px; text-align: right; }
.temp-max { font-size: 17px; font-weight: 700; color: var(--max-temp); min-width: 40px; text-align: right; }
</style>
