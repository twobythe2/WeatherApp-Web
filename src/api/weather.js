const API_KEY = import.meta.env.VITE_QWEATHER_API_KEY || ''
const API_HOST = import.meta.env.VITE_QWEATHER_API_HOST || 'devapi.qweather.com'
const BASE_URL = `https://${API_HOST}`

export async function searchCity(keyword) {
  const res = await fetch(`${BASE_URL}/geo/v2/city/lookup?location=${encodeURIComponent(keyword)}&key=${API_KEY}`)
  const data = await res.json()
  if (data.code !== '200') throw new Error(`城市搜索失败: ${data.code}`)
  return data.location || []
}

export async function fetchNowWeather(locationId) {
  const res = await fetch(`${BASE_URL}/v7/weather/now?location=${locationId}&key=${API_KEY}`)
  const data = await res.json()
  if (data.code !== '200') throw new Error(`实时天气获取失败: ${data.code}`)
  return data.now
}

export async function fetch7DayForecast(locationId) {
  const res = await fetch(`${BASE_URL}/v7/weather/7d?location=${locationId}&key=${API_KEY}`)
  const data = await res.json()
  if (data.code !== '200') throw new Error(`天气预报获取失败: ${data.code}`)
  return data.daily || []
}

export async function fetchAirQuality(lat, lon) {
  const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5,pm10,ozone,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide`
  const res = await fetch(url)
  const data = await res.json()
  if (!data.current) throw new Error('空气质量数据获取失败')
  const c = data.current
  return {
    aqi: Math.round(c.us_aqi || 0),
    pm2p5: c.pm2_5 || 0,
    pm10: c.pm10 || 0,
    o3: c.ozone || 0,
    no2: c.nitrogen_dioxide || 0,
    so2: c.sulphur_dioxide || 0,
    co: c.carbon_monoxide || 0,
    pubTime: new Date().toISOString()
  }
}

export function getAqiLevel(aqi) {
  if (aqi <= 50) return { label: '优', color: '#4A9E7A', bgTop: '#5DB890', bgBottom: '#4A9E7A' }
  if (aqi <= 100) return { label: '良', color: '#B8A040', bgTop: '#D4BC50', bgBottom: '#B8A040' }
  if (aqi <= 150) return { label: '轻度污染', color: '#C07848', bgTop: '#D89058', bgBottom: '#C07848' }
  if (aqi <= 200) return { label: '中度污染', color: '#A84848', bgTop: '#C05858', bgBottom: '#A84848' }
  if (aqi <= 300) return { label: '重度污染', color: '#7E5298', bgTop: '#9462B0', bgBottom: '#7E5298' }
  return { label: '严重污染', color: '#5E3A7E', bgTop: '#7248A0', bgBottom: '#5E3A7E' }
}

// 对齐桌面版 WeatherPage 的天气卡片渐变
export function getWeatherGradient(iconCode, isDay = true) {
  const code = parseInt(iconCode)
  // 晴/白天
  if (code === 100 || code === 150) return { from: '#FF8A50', to: '#FFB347' }
  // 多云
  if (code >= 101 && code <= 104) return { from: '#64B5F6', to: '#90CAF9' }
  // 晴夜
  if (code >= 150 && code <= 154) return { from: '#1A1A3E', to: '#2D2D6B' }
  // 雨
  if (code >= 300 && code <= 399) return { from: '#5C7C99', to: '#7B9DB5' }
  // 大雨
  if (code >= 400 && code <= 499) return { from: '#4A6F8A', to: '#5D8AA8' }
  // 雪
  if (code >= 500 && code <= 515) return { from: '#7899B0', to: '#A0B8CC' }
  // 雷暴
  if (code >= 522 && code <= 531) return { from: '#5A6E7C', to: '#6B7F8E' }
  // 雾/霾
  if (code >= 532) return { from: '#8E9EAB', to: '#B0BEC5' }
  // 默认
  return { from: '#4A90D9', to: '#64B5F6' }
}
