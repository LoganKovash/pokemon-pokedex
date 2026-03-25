<script setup lang="ts">
defineProps<{
  pokemon: any
  getTypeColor: (type: string) => string
}>()
</script>

<template>
  <div class="card" @click="navigateTo(`/pokemon/${pokemon.id}`)">
    <div class="id">#{{ pokemon.id.toString().padStart(3, '0') }}</div>

    <div class="sprite">
      <img :src="pokemon.sprites.front_default" :alt="pokemon.name" />
    </div>

    <p class="name">{{ pokemon.name }}</p>

    <div class="types">
      <span
        v-for="t in pokemon.types"
        :key="t.type.name"
        class="type-badge"
        :style="{ background: getTypeColor(t.type.name) }"
      >
        {{ t.type.name }}
      </span>
    </div>
  </div>
</template>

<style scoped>

/* card */
.card {
  background: #f5f5f5;
  border-radius: 16px;
  padding: 2rem 1rem 1rem 1rem;
  text-align: center;
  border: 3px solid #222;
  position: relative;

  box-shadow:
    inset 0 2px 4px rgba(0,0,0,0.2),
    0 6px 12px rgba(0,0,0,0.3);

  transition: transform 0.15s ease;
}

.card:hover {
  transform: translateY(-4px) scale(1.02);
}

/* ID number */
.id {
  position: absolute;
  top: 8px;
  left: 10px;
  font-size: 0.75rem;
  font-weight: bold;
  color: #555;
}

/* Sprite container */
.sprite {
  background: #e0e0e0;
  border-radius: 10px;
  padding: 0.5rem;
  margin-bottom: 0.5rem;

  box-shadow: inset 0 2px 5px rgba(0,0,0,0.15);
}

.sprite img {
  width: 100px;
  height: 100px;
}

/* Name */
.name {
  font-family: 'Press Start 2P', monospace;
  font-weight: bold;
  text-transform: capitalize;
  letter-spacing: 1px;
}

.types {
  display: flex;
  justify-content: center;
  gap: 0.3rem;
  margin-top: 0.5rem;
}

.type-badge {
  font-size: 0.6rem;
  color: white;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  text-transform: capitalize;
}
</style>