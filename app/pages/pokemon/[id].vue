<script setup lang="ts">
import { useRoute, navigateTo, computed } from '#imports'

const route = useRoute()
const id = route.params.id

type PokemonDetail = {
  id: number
  name: string
  height: number
  weight: number
  abilities: {
    ability: { name: string }
  }[]
  sprites: {
    front_default: string
  }
}

const { data: pokemon, pending, error } = await useAsyncData<PokemonDetail>(
  `pokemon-${id}`,
  () => $fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
)

const abilitiesList = computed(() => {
  if (!pokemon.value) return ''
  return pokemon.value.abilities
    .map(a => a.ability.name.charAt(0).toUpperCase() + a.ability.name.slice(1))
    .join(', ')
})
</script>

<template>
  <div class="container">

    <button class="back" @click="navigateTo('/')">Back</button>

    <!-- Loading state -->
    <div v-if="pending" class="loading">
      Loading Pokémon...
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="error">
      Oops! Could not fetch Pokémon.
      <pre>{{ error.message }}</pre>
    </div>

    <!-- Success -->
    <div v-else class="card">
      <h1 class="name">{{ pokemon?.name }}</h1>

      <img :src="pokemon?.sprites.front_default" :alt="pokemon?.name" />

      <div class="info-container">
        <p><strong>ID:</strong> {{ pokemon?.id }}</p>
        <p><strong>Height:</strong> {{ pokemon?.height }}</p>
        <p><strong>Weight:</strong> {{ pokemon?.weight }}</p>
  
        <div>
          <strong>Abilities:</strong> {{ abilitiesList }}
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.loading, .error {
  text-align: center;
  font-family: 'Press Start 2P', monospace;
  font-size: 0.75rem;
  color: white;
  margin-top: 3rem;
}

.error pre {
  margin-top: 0.5rem;
  color: #ffcccb;
  font-size: 0.65rem;
}

.container {
  padding: 2rem;
  min-height: 100vh;
  background: #d32f2f;
}

.back {
  margin-bottom: 1rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
}

.card {
  max-width: 400px;
  margin: 0 auto;
  background: #f5f5f5;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  border: 3px solid #222;
  box-shadow:
    inset 0 2px 4px rgba(0,0,0,0.2),
    0 6px 12px rgba(0,0,0,0.3);

  p {
    margin: 0;
  }
}

.info-container {
  padding: 1em;
  background: #e0e0e0;
  border: 1px solid #ccc;
  border-radius: 5px;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 1rem;
}

.name {
  text-transform: capitalize;
  font-family: 'Press Start 2P', monospace;
}

img {
  width: 150px;
  height: 150px;
}
</style>