<script setup lang="ts">
// The bouquet seen from above: a meadow with one blossom for each right answer. A new blossom opens like a firework:
// a flash and a ring, then the petals shoot out from the heart and unfold. The blossoms are drawn from
// src/data/blossoms.ts; with reduced motion they simply appear.
import type { Bloom } from "../core/index.ts";
import { blossomOf } from "../data/blossoms.ts";

withDefaults(defineProps<{ bouquet: readonly Bloom[]; label: string; size?: number; animate?: boolean }>(), {
  size: 100,
  animate: true,
});

/** The angle of petal `index` of a ring of `count` petals, in degrees. */
const angle = (index: number, count: number): number => (index * 360) / count;
</script>

<template>
  <svg class="bouquet" :class="{ still: !animate }" :viewBox="`0 0 ${size} ${size}`" role="img" :aria-label="label">
    <rect :width="size" :height="size" class="meadow" />
    <g :transform="`scale(${size / 100})`">
      <circle cx="18" cy="22" r="14" class="patch" />
      <circle cx="82" cy="30" r="18" class="patch" />
      <circle cx="30" cy="84" r="16" class="patch" />
      <circle cx="80" cy="80" r="12" class="patch" />
    </g>
    <g
      v-for="(bloom, index) in bouquet"
      :key="index"
      class="blossom"
      :transform="`translate(${bloom.x} ${bloom.y}) rotate(${bloom.turn})`"
    >
      <circle v-if="blossomOf(bloom.kind).glow" class="glow" r="22" :fill="blossomOf(bloom.kind).glow" />
      <circle class="flash" r="4" />
      <circle class="ring" r="3" />
      <circle
        v-for="spark in blossomOf(bloom.kind).sparks ?? 0"
        :key="`spark-${spark}`"
        class="spark"
        r="0.9"
        :fill="blossomOf(bloom.kind).glow ?? '#fff'"
        :style="{ '--angle': `${angle(spark - 1, blossomOf(bloom.kind).sparks ?? 1)}deg` }"
      />
      <g v-for="(layer, ring) in blossomOf(bloom.kind).layers" :key="ring" :transform="`rotate(${layer.offset ?? 0})`">
        <g v-for="petal in layer.count" :key="petal" :transform="`rotate(${angle(petal - 1, layer.count)})`">
          <ellipse
            class="petal"
            cx="0"
            :cy="-layer.length / 2"
            :rx="layer.width / 2"
            :ry="layer.length / 2"
            :fill="layer.color"
            :style="{ animationDelay: `${0.15 + ring * 0.15 + (petal - 1) * 0.02}s` }"
          />
        </g>
      </g>
      <circle class="heart" :r="blossomOf(bloom.kind).heart.radius" :fill="blossomOf(bloom.kind).heart.color" />
    </g>
  </svg>
</template>

<style scoped>
.bouquet {
  display: block;
  width: 100%;
  max-width: 24rem;
  margin: 0 auto;
  border-radius: 0.75rem;
}

.meadow {
  fill: #2f6a3a;
}

.patch {
  fill: #3a7d44;
}

.petal {
  transform: scale(1);
  transform-origin: 0 0;
  stroke: rgb(0 0 0 / 12%);
  stroke-width: 0.25;
  animation: unfold 0.9s cubic-bezier(0.2, 1.4, 0.4, 1) both;
}

.heart {
  animation: pop 0.5s ease-out 0.5s both;
  transform-origin: 0 0;
}

.flash {
  fill: #fff;
  opacity: 0;
  animation: flash 0.5s ease-out both;
}

.ring {
  fill: none;
  stroke: #fff;
  stroke-width: 0.8;
  opacity: 0;
  animation: ring 0.9s ease-out both;
}

.glow {
  opacity: 0.35;
  transform-origin: 0 0;
  animation: glow 1.2s ease-out both;
}

.spark {
  opacity: 0;
  animation: spark 0.9s ease-out both;
}

@keyframes glow {
  from {
    opacity: 0;
    transform: scale(0.2);
  }

  40% {
    opacity: 0.6;
  }

  to {
    opacity: 0.35;
    transform: scale(1);
  }
}

@keyframes spark {
  0% {
    opacity: 1;
    transform: rotate(var(--angle)) translateX(2px);
  }

  100% {
    opacity: 0;
    transform: rotate(var(--angle)) translateX(26px);
  }
}

@keyframes unfold {
  from {
    transform: scale(0.05);
    opacity: 0;
  }

  30% {
    opacity: 1;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes pop {
  from {
    transform: scale(0);
  }

  to {
    transform: scale(1);
  }
}

@keyframes flash {
  0% {
    opacity: 0.95;
    transform: scale(0.2);
  }

  100% {
    opacity: 0;
    transform: scale(3);
  }
}

@keyframes ring {
  0% {
    opacity: 0.9;
    transform: scale(0.3);
  }

  100% {
    opacity: 0;
    transform: scale(5);
  }
}

.flash,
.ring {
  transform-origin: 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .petal,
  .heart,
  .glow {
    animation: none;
  }

  .flash,
  .ring,
  .spark {
    display: none;
  }
}

.still .petal,
.still .heart,
.still .glow {
  animation: none;
}

.still .flash,
.still .ring,
.still .spark {
  display: none;
}
</style>
