<script setup lang="ts">
defineProps<{ modelValue: string }>()
defineEmits(['update:modelValue'])
</script>

<template>
  <input
    :value="modelValue"
    @input="$emit('update:modelValue', ($event?.target as HTMLInputElement)?.value)"
    placeholder="Search Pokémon by name, id or type"
    class="search"
  />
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
</style>