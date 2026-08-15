<template>
  <div class="air-page">
    <AirQualityCard v-if="airData" :data="airData" />
    <div v-else-if="loading" class="loading">
      <div class="pulse-ring"></div>
      <p>正在获取空气质量数据...</p>
    </div>
    <div v-else class="empty">
      <p>先选择城市查看空气质量</p>
    </div>
  </div>
</template>

<script setup>
import AirQualityCard from '../components/AirQualityCard.vue'
defineProps({ airData: { type: Object, default: null }, loading: { type: Boolean, default: false } })
</script>

<style scoped>
.air-page { padding: 20px; }
.loading, .empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  min-height: 300px; color: var(--text-dim); font-size: 16px;
}
.pulse-ring {
  width: 60px; height: 60px; border-radius: 50%; border: 3px solid var(--border);
  animation: pulse 1.5s ease-in-out infinite; margin-bottom: 16px;
}
@keyframes pulse { 0%,100% { transform: scale(1); opacity: 0.5; } 50% { transform: scale(1.2); opacity: 1; } }
</style>
