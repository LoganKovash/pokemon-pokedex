<script setup lang="ts">
import { ref } from 'vue'
import { useTypeColors } from '@/composables/useTypeColors'
import { usePokemon } from '@/composables/usePokemon'

const search = ref('')
const selectedType = ref<string | null>(null)

const { getTypeColor, allTypes } = useTypeColors()

const { data } = await useAsyncData('pokemon', async () => {
  return Promise.all(
    Array.from({ length: 60 }, (_, i) =>
      $fetch(`https://pokeapi.co/api/v2/pokemon/${i + 1}`)
    )
  )
})

const filteredPokemon = usePokemon(data, search, selectedType)
</script>

<template>
  <div class="container">
    <h1 class="title">Pokédex</h1>

    <SearchBar v-model="search" />

    <TypeFilter
      :types="allTypes"
      :selectedType="selectedType"
      :getTypeColor="getTypeColor"
      @update:selectedType="selectedType = $event"
    />

    <PokemonGrid
      :pokemon="filteredPokemon"
      :getTypeColor="getTypeColor"
    />

    <div v-if="filteredPokemon.length === 0" class="no-results">
      No Pokémon found
    </div>
  </div>
</template>

<style scoped>

/* container*/
.container {
  padding: 2rem;
  background: #d32f2f;
  min-height: 100vh;
}

/* Title */
.title {
  font-family: 'Press Start 2P', monospace;
  text-align: center;
  margin-bottom: 2rem;
  color: white;
  letter-spacing: 2px;
}

.no-results {
  text-align: center;
  font-family: 'Press Start 2P', monospace;
  color: white;
  margin-top: 3rem;
}

</style>