<template>
  <div class="app" :class="theme" :style="appStyle">
    <!-- 顶部标题栏 -->
    <div class="header">
      <div class="header-deco spot-tr"></div>
      <div class="header-deco spot-bl"></div>
      <div class="header-content">
        <div class="header-left">
          <span class="header-city">{{ currentCity?.name || 'WeatherApp' }}</span>
          <span v-if="nowWeather" class="header-summary">{{ nowWeather.text }} {{ nowWeather.temp }}°C</span>
        </div>
        <div class="header-btns">
          <button class="header-btn" @click="toggleTheme">{{ theme === 'dark' ? '☀️' : '🌙' }}</button>
        </div>
      </div>
    </div>

    <!-- 搜索栏区域 -->
    <div class="search-area">
      <CitySearch @select="onCitySelect" />
    </div>

    <!-- 主内容区 -->
    <div class="content">
      <WeatherPage v-show="activeTab === 'weather'" :now="nowWeather" :loading="loadingWeather" :isDay="isDay" :cityName="currentCity?.name" />
      <ForecastPage v-show="activeTab === 'forecast'" :forecast="forecast" />
      <AirQualityPage v-show="activeTab === 'air'" :airData="airQuality" :loading="loadingAir" />
    </div>

    <!-- 底部导航 -->
    <BottomNav v-model="activeTab" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CitySearch from './components/CitySearch.vue'
import BottomNav from './components/BottomNav.vue'
import WeatherPage from './pages/WeatherPage.vue'
import ForecastPage from './pages/ForecastPage.vue'
import AirQualityPage from './pages/AirQualityPage.vue'
import { themes } from './utils/theme'
import { fetchNowWeather, fetch7DayForecast, fetchAirQuality } from './api/weather'

const theme = ref(localStorage.getItem('weather-theme') || 'light')
const activeTab = ref('weather')
const currentCity = ref(null)
const nowWeather = ref(null)
const forecast = ref([])
const airQuality = ref(null)
const loadingWeather = ref(false)
const loadingAir = ref(false)

const isDay = computed(() => {
  if (!nowWeather.value?.obsTime) return true
  const hour = new Date(nowWeather.value.obsTime).getHours()
  return hour >= 6 && hour < 18
})

const appStyle = computed(() => {
  const t = themes[theme.value]
  return Object.entries(t).reduce((acc, [k, v]) => {
    acc['--' + k.replace(/([A-Z])/g, '-$1').toLowerCase()] = v
    return acc
  }, {})
})

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  localStorage.setItem('weather-theme', theme.value)
}

async function onCitySelect(city) {
  currentCity.value = city
  loadingWeather.value = true
  loadingAir.value = true
  try {
    const [now, fc] = await Promise.all([
      fetchNowWeather(city.id),
      fetch7DayForecast(city.id)
    ])
    nowWeather.value = now
    forecast.value = fc
  } catch (e) { console.error('Weather error:', e) }
  finally { loadingWeather.value = false }
  try {
    airQuality.value = await fetchAirQuality(parseFloat(city.lat), parseFloat(city.lon))
  } catch (e) { console.error('Air error:', e) }
  finally { loadingAir.value = false }
}
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body, #app { height: 100%; width: 100%; overflow: hidden; }
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: #e0e0e0;
}
.app {
  display: flex; flex-direction: column; height: 100vh; max-width: 480px;
  margin: 0 auto; background: var(--bg); color: var(--text);
  transition: background 0.4s, color 0.4s; overflow: hidden;
  position: relative;
}

/* ===== 顶部标题栏 ===== */
.header {
  height: 60px; flex-shrink: 0; position: relative; overflow: hidden;
  background: linear-gradient(90deg, var(--header-from), var(--header-to));
}
.header-deco {
  position: absolute; border-radius: 50%; pointer-events: none;
}
.spot-tr {
  width: 120px; height: 120px; top: -50px; right: -20px;
  background: rgba(255,255,255,0.06);
  animation: driftX 8s ease-in-out infinite alternate;
}
.spot-bl {
  width: 80px; height: 80px; bottom: -30px; left: -20px;
  background: rgba(255,255,255,0.04);
  animation: driftY 7s ease-in-out infinite alternate;
}
@keyframes driftX { from { transform: translateX(0); } to { transform: translateX(15px); } }
@keyframes driftY { from { transform: translateY(0); } to { transform: translateY(-12px); } }

.header-content {
  position: relative; z-index: 1; display: flex; align-items: center;
  justify-content: space-between; height: 100%; padding: 0 16px 0 16px;
}
.header-left { display: flex; flex-direction: column; gap: 2px; }
.header-city { font-size: 20px; font-weight: 700; color: #fff; }
.header-summary { font-size: 12px; color: rgba(255,255,255,0.75); }
.header-btns { display: flex; gap: 8px; }
.header-btn {
  width: 40px; height: 40px; border-radius: 12px; border: none;
  background: rgba(255,255,255,0.15); backdrop-filter: blur(10px);
  font-size: 18px; cursor: pointer; display: flex; align-items: center;
  justify-content: center; transition: background 0.2s;
}
.header-btn:hover { background: rgba(255,255,255,0.25); }

/* ===== 搜索栏区域 ===== */
.search-area {
  height: 64px; flex-shrink: 0; background: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; padding: 0 14px;
  position: relative;
}

/* ===== 主内容区 ===== */
.content { flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; }
</style>
