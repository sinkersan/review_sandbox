<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useQuery } from '@tanstack/vue-query';
import Card from 'primevue/card';
import Message from 'primevue/message';
import Skeleton from 'primevue/skeleton';

import { fetchPost, fetchUser } from '@/api/posts';

const route = useRoute();
const id = Number(route.params.id);

const { data: post, isPending, isError } = useQuery({
  queryKey: ['post', id],
  queryFn: () => fetchPost(id),
});

const userId = computed(() => post.value?.userId);

const { data: author } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => fetchUser(userId.value!),
  enabled: computed(() => !!userId.value),
});
</script>

<template>
  <section>
    <RouterLink to="/posts">← Back to list</RouterLink>

    <Message v-if="isError" severity="error">Post not found</Message>

    <Skeleton v-else-if="isPending" height="240px" class="card" />

    <Card v-else-if="post" class="card">
      <template #title>{{ post.title }}</template>
      <template #subtitle>{{ author?.name }}</template>
      <template #content>
        <div v-html="post.body" />
      </template>
    </Card>

    <nav class="nav">
      <RouterLink v-if="id > 1" :to="`/posts/${id - 1}`">← Previous</RouterLink>
      <RouterLink :to="`/posts/${id + 1}`">Next →</RouterLink>
    </nav>
  </section>
</template>

<style scoped>
.card {
  margin-top: 16px;
}

.nav {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}
</style>
