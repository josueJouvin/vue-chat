<template>
  <section>
    <h3>Counter: {{ counter }}</h3>
    <h3>Square: {{ square }}</h3>

    <button @click="counter++">Increment+</button>
    <button @click="counter--">Decrement-</button>
  </section>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
const counter = ref(0);
const square = computed(() => counter.value * counter.value);
</script>
