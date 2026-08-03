<script setup lang="ts">
import { computed, ref } from 'vue'
import { characterRelations, characters, relationLabels, type CharacterRelation } from '../../book/characters'

const selectedId = ref('lin')
const selected = computed(() => characters.find((character) => character.id === selectedId.value) || characters[0])
const characterById = (id: string) => characters.find((character) => character.id === id)
const relationships = computed(() => characterRelations.filter((relation) => relation.from === selectedId.value || relation.to === selectedId.value))
const peer = (relation: CharacterRelation) => characterById(relation.from === selectedId.value ? relation.to : relation.from)
</script>

<template>
  <main class="character-page">
    <section class="character-intro page-shell">
      <p class="eyebrow">CHARACTER CONSTELLATION</p>
      <h1>人物关系</h1>
      <p class="page-lead">从童年教室出发，亲情、友谊、竞争与科研关系不断扩散。选择任意人物，查看他或她与主线的连接。</p>
    </section>

    <section class="character-map-wrap" aria-label="《天才女友》主要人物关系图">
      <svg class="relationship-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line v-for="relation in characterRelations" :key="`${relation.from}-${relation.to}`" :class="['relation-line', `relation-${relation.kind}`, { active: relation.from === selectedId || relation.to === selectedId }]" :x1="characterById(relation.from)?.position.x" :y1="characterById(relation.from)?.position.y" :x2="characterById(relation.to)?.position.x" :y2="characterById(relation.to)?.position.y" />
      </svg>
      <div class="character-cells">
        <button v-for="character in characters" :key="character.id" type="button" :class="['character-cell', `kind-${character.kind}`, { active: character.id === selectedId }]" :style="{ '--cell-x': `${character.position.x}%`, '--cell-y': `${character.position.y}%` }" :aria-pressed="character.id === selectedId" @click="selectedId = character.id">
          <strong>{{ character.name }}</strong><span>{{ character.role }}</span>
        </button>
      </div>
    </section>

    <section class="character-detail content-band" aria-live="polite">
      <div class="selected-character">
        <p class="section-label">当前人物</p>
        <h2>{{ selected.name }}</h2>
        <p>{{ selected.description }}</p>
      </div>
      <div class="selected-ties">
        <p class="section-label">关系连接</p>
        <ul>
          <li v-for="relation in relationships" :key="`${relation.from}-${relation.to}`"><span :class="`dot-${relation.kind}`" aria-hidden="true"></span><strong>{{ peer(relation)?.name }}</strong><small>{{ relationLabels[relation.kind] }} · {{ relation.label }}</small></li>
        </ul>
      </div>
    </section>

    <section class="relation-legend content-band" aria-label="关系图例">
      <span v-for="(label, kind) in relationLabels" :key="kind"><i :class="`legend-${kind}`" aria-hidden="true"></i>{{ label }}</span>
    </section>
  </main>
</template>
