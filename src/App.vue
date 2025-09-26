<script setup lang="ts">
const items = [1, 2, 3]
</script>

<template lang="pug">
  h1 You did it!
  p
    | Visit
    a(href="https://vuejs.org/" target="_blank" rel="noopener") vuejs.org
    | to read the documentation
  p.
    `123span aaasd`
    a(href="https://vuejs.org/" target="_blank" rel="noopener") vuejs.org
  ul
    li(v-for="x in 3" :key="x") item {{x}}
  ul
    li(v-for="x in items" :key="x") item {{x}}
</template>

<style scoped></style>
