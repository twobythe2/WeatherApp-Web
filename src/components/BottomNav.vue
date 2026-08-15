<template>
  <nav class="bottom-nav">
    <div class="nav-inner">
      <button v-for="tab in tabs" :key="tab.key"
        :class="['nav-item', { active: modelValue === tab.key }]"
        @click="$emit('update:modelValue', tab.key)">
        <span class="nav-icon">{{ tab.icon }}</span>
        <span class="nav-label">{{ tab.label }}</span>
      </button>
    </div>
    <div class="indicator" :style="indicatorStyle"></div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ modelValue: { type: String, default: 'weather' } })
defineEmits(['update:modelValue'])
const tabs = [
  { key: 'weather', icon: '\u26c5', label: '\u5929\u6c14' },
  { key: 'forecast', icon: '\ud83d\udcc5', label: '\u9884\u62a5' },
  { key: 'air', icon: '\ud83c\udf2c\ufe0f', label: '\u7a7a\u6c14' },
]
const indicatorStyle = computed(() => {
  const idx = tabs.findIndex(t => t.key === props.modelValue)
  const left = `calc(${idx * 25}% + 25% - 20px)`
  return { left, background: 'linear-gradient(90deg, #4A90D9, #7B61FF)' }
})
</script>

<style scoped>
.bottom-nav {
  height: 60px; flex-shrink: 0; position: relative;
  background: var(--nav-bg); border-top: 1px solid var(--border);
}
.nav-inner {
  display: flex; justify-content: space-around; align-items: center;
  height: 100%; position: relative; z-index: 1;
}
.nav-item {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  background: none; border: none; cursor: pointer; padding: 6px 0;
  width: 25%; transition: all 0.3s;
}
.nav-item .nav-icon { font-size: 18px; opacity: 0.5; transition: all 0.3s; }
.nav-item .nav-label { font-size: 11px; color: var(--nav-text); transition: all 0.3s; }
.nav-item.active .nav-icon { opacity: 1; }
.nav-item.active .nav-label { color: var(--nav-active); font-weight: 700; }
.indicator {
  position: absolute; bottom: 0; height: 3px; width: 40px;
  border-radius: 1.5px; transition: left 0.3s ease;
}
</style>
