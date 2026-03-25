<script setup lang="ts">
defineProps<{
  types: string[]
  selectedType: string | null
  getTypeColor: (type: string) => string
}>()

const emit = defineEmits(['update:selectedType'])
</script>

<template>
  <div class="type-filters">
    <button
      class="type-button all"
      :class="{ active: !selectedType }"
      @click="emit('update:selectedType', null)"
    >
      All
    </button>

    <button
      v-for="type in types"
      :key="type"
      class="type-button"
      :class="{ active: selectedType === type }"
      :style="{ background: getTypeColor(type) }"
      @click="emit('update:selectedType', type)"
    >
      {{ type }}
    </button>
  </div>
</template>

<style scoped>
/* container*/
.container {
  padding: 2rem;
  background: #d32f2f;
  min-height: 100vh;
}

/* search */
.search {
  display: flex;
  margin: 0 auto 2rem auto;
  padding: 0.5rem 1rem;
  width: 400px;
  border-radius: 8px;
  font-family: monospace;
}

/* type filters */
.type-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.type-button {
  border: none;
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  font-size: 0.6rem;
  text-transform: capitalize;
  color: white;
  cursor: pointer;
  opacity: 0.7;
  transition: all 0.15s ease;
}

.type-button:hover {
  opacity: 1;
  transform: scale(1.05);
}

.type-button.active {
  outline: 2px solid #fff;
  opacity: 1;
}

.type-button.all {
  background: #444;
}
</style>