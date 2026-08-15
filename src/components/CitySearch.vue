<template>
  <div class="search-row">
    <div class="search-input-wrap" :class="{ focused }">
      <span class="search-icon">🔍</span>
      <input v-model="query" placeholder="输入城市名，如：北京"
        @input="onInput" @focus="focused = true; showResults = results.length > 0"
        @blur="focused = false; setTimeout(() => showResults = false, 200)"
        @keydown.enter="selectFirst" />
    </div>
    <button class="search-btn" @click="doSearch">搜索</button>
  </div>
  <div v-if="errorMsg" class="error-msg">{{ errorMsg }}</div>
  <div v-if="showResults && results.length" class="results-dropdown">
    <div v-for="city in results" :key="city.id" class="result-item" @mousedown="selectCity(city)">
      <span class="city-name">{{ city.name }}</span>
      <span class="city-region">{{ city.adm1 }} {{ city.adm2 }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { searchCity } from '../api/weather'
const emit = defineEmits(['select'])
const query = ref('')
const results = ref([])
const showResults = ref(false)
const focused = ref(false)
const errorMsg = ref('')
let timer = null

function onInput() {
  clearTimeout(timer)
  errorMsg.value = ''
  if (query.value.trim().length < 1) { results.value = []; return }
  timer = setTimeout(doSearch, 400)
}
async function doSearch() {
  console.log('[Search] doSearch called, query:', query.value)
  if (!query.value.trim()) { console.log('[Search] empty query, return'); return }
  errorMsg.value = ''
  try {
    console.log('[Search] calling API...')
    results.value = await searchCity(query.value.trim())
    console.log('[Search] API returned', results.value.length, 'results')
    showResults.value = results.value.length > 0
    if (results.value.length === 0) errorMsg.value = '未找到该城市'
  } catch (e) {
    results.value = []
    errorMsg.value = '搜索失败: ' + e.message
    console.error('[Search] error:', e)
  }
}
function selectFirst() { if (results.value.length) selectCity(results.value[0]) }
function selectCity(city) { query.value = city.name; showResults.value = false; emit('select', city) }
</script>

<style scoped>
.search-row { display: flex; gap: 8px; width: 100%; align-items: center; }
.search-input-wrap {
  flex: 1; display: flex; align-items: center; height: 40px;
  background: var(--input-bg); border-radius: 12px;
  border: 1px solid var(--input-border); padding: 0 10px 0 10px;
  transition: all 0.2s; position: relative;
}
.search-input-wrap.focused {
  border-color: var(--input-border-focus); border-width: 2px;
  box-shadow: 0 0 0 3px var(--input-glow); padding: 0 9px 0 9px;
}
.search-icon { font-size: 14px; opacity: 0.5; margin-right: 6px; flex-shrink: 0; }
.search-input-wrap input {
  flex: 1; border: none; background: transparent; font-size: 14px;
  color: var(--input-text); outline: none;
}
.search-input-wrap input::placeholder { color: var(--input-placeholder); }
.search-btn {
  width: 68px; height: 40px; border-radius: 12px; border: none;
  background: linear-gradient(180deg, var(--search-btn-from), var(--search-btn-to));
  color: #fff; font-size: 14px; font-weight: 700; cursor: pointer;
  position: relative; overflow: hidden; transition: transform 0.15s;
  flex-shrink: 0;
}
.search-btn::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: rgba(255,255,255,0.2);
}
.search-btn:hover { transform: scale(1.03); }
.search-btn:active { transform: scale(0.97); }
.results-dropdown {
  position: absolute; top: 100%; left: 14px; right: 14px;
  background: var(--search-result-bg); border-radius: 12px;
  border: 1px solid var(--border); box-shadow: 0 4px 20px var(--shadow);
  z-index: 100; max-height: 280px; overflow-y: auto;
}
.result-item {
  padding: 14px 20px; cursor: pointer; display: flex; justify-content: space-between;
  align-items: center; border-bottom: 1px solid var(--divider); transition: background 0.15s;
}
.result-item:last-child { border-bottom: none; }
.result-item:hover { background: var(--search-result-hover); }
.city-name { font-size: 15px; font-weight: 700; color: var(--text); }
.city-region { font-size: 12px; color: var(--text-dim); }
.error-msg {
  padding: 8px 14px; font-size: 13px; color: #e53935;
  background: rgba(229,57,53,0.08); border-radius: 8px; margin-top: 6px;
}
</style>
