<script setup lang="ts">
import { onMounted, ref } from 'vue';

const props = defineProps<{ userId: number }>();

const name = ref('');

onMounted(async () => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${props.userId}`);
  const user = await response.json();
  name.value = user.name;
});
</script>

<template>
  <span>{{ name }}</span>
</template>
