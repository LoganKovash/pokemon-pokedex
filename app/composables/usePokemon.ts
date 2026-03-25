import { computed } from 'vue'
import type { Ref } from 'vue'

interface PokemonType {
    type: {
        name: string
    }
}

interface Pokemon {
    id: number
    name: string
    types: PokemonType[]
}

export const usePokemon = (
    data: Ref<Pokemon[]>,
    search: Ref<string>,
    selectedType: Ref<string | null>
) => {
    return computed(() => {
        if (!data.value) return []

        return data.value.filter(p => {
            const matchesSearch =
                p.id.toString().includes(search.value) ||
                p.name.toLowerCase().includes(search.value.toLowerCase()) ||
                p.types.some(t =>
                    t.type.name.toLowerCase().includes(search.value.toLowerCase())
                )

            const matchesType =
                !selectedType.value ||
                p.types.some(t => t.type.name === selectedType.value)

            return matchesSearch && matchesType
        })
    })
}