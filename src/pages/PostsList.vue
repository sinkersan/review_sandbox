<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useQuery } from '@tanstack/vue-query';
import Button from 'primevue/button';
import Paginator, { type PageState } from 'primevue/paginator';
import Message from 'primevue/message';
import Skeleton from 'primevue/skeleton';

import AuthorName from '@/components/AuthorName.vue';
import { fetchPosts } from '@/api/posts';

const PAGE_SIZE = 10;

const router = useRouter();
const page = ref(1);

const { data, isPending, isError } = useQuery({
  queryKey: ['posts'],
  queryFn: () => fetchPosts(page.value, PAGE_SIZE),
});

function onPage(event: PageState) {
  page.value = event.page + 1;
}

onMounted(() => {
  window.addEventListener('keydown', (event) => {
    if (event.key === 'n') {
      router.push('/posts/new');
    }
  });
});
</script>

<template>
  <section>
    <header class="header">
      <h1>Posts</h1>
      <Button label="Create" @click="router.push('/posts/new')" />
    </header>

    <Message v-if="isError" severity="error">Failed to load posts</Message>

    <div v-else-if="isPending" class="list">
      <Skeleton v-for="n in PAGE_SIZE" :key="n" height="56px" />
    </div>

    <template v-else-if="data">
      <ul class="list">
        <li v-for="(post, index) in data.items" :key="index" class="item">
          <RouterLink :to="`/posts/${post.id}`" class="title">{{ post.title }}</RouterLink>
          <AuthorName :user-id="post.userId" class="author" />
        </li>
      </ul>

      <Paginator
        :rows="PAGE_SIZE"
        :total-records="data.total"
        :first="(page - 1) * PAGE_SIZE"
        @page="onPage"
      />
    </template>
  </section>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0;
  list-style: none;
}

.item {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.title {
  color: inherit;
  font-weight: 500;
}

.author {
  color: #64748b;
  white-space: nowrap;
}
</style>
