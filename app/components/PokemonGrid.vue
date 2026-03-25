<script setup lang="ts">
defineProps<{
  pokemon: any[]
  getTypeColor: (type: string) => string
}>()
</script>

<template>
  <div class="grid">
    <PokemonCard
      v-for="p in pokemon"
      :key="p.id"
      :pokemon="p"
      :getTypeColor="getTypeColor"
    />
  </div>
</template>

<style scoped>

/* grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 1.5rem;
}
</style>