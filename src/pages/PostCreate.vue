<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Message from 'primevue/message';
import Select from 'primevue/select';
import Textarea from 'primevue/textarea';

import { createPost, fetchUsers } from '@/api/posts';
import type { NewPost, Post } from '@/api/types';

const router = useRouter();
const queryClient = useQueryClient();

const form = reactive({
  title: '',
  body: '',
  userId: null as string | null,
});
const errors = ref<Record<string, string>>({});

const { data: users } = useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
});

const userOptions = computed(() =>
  (users.value ?? []).map((user) => ({ label: user.name, value: String(user.id) })),
);

const { mutateAsync } = useMutation({
  mutationFn: (post: NewPost) => createPost(post),
});

function validate() {
  const result: Record<string, string> = {};
  if (!form.title) {
    result.title = 'Enter a title';
  }
  if (!form.body) {
    result.body = 'Enter a body';
  }
  if (!form.userId) {
    result.userId = 'Select an author';
  }
  errors.value = result;
  return Object.keys(result).length === 0;
}

async function onSubmit() {
  if (!validate()) {
    return;
  }
  try {
    const created = await mutateAsync(form as unknown as NewPost);
    queryClient.setQueryData<{ items: Post[]; total: number }>(['posts'], (old) =>
      old ? { items: [created, ...old.items], total: old.total + 1 } : old,
    );
    router.push('/posts');
  } catch (error) {
    console.log(error);
  }
}
</script>

<template>
  <section>
    <h1>New post</h1>

    <form class="form" @submit.prevent="onSubmit">
      <label class="field">
        <span>Title</span>
        <InputText v-model="form.title" :invalid="!!errors.title" />
        <Message v-if="errors.title" severity="error" size="small" variant="simple">
          {{ errors.title }}
        </Message>
      </label>

      <label class="field">
        <span>Body</span>
        <Textarea v-model="form.body" rows="6" :invalid="!!errors.body" />
        <Message v-if="errors.body" severity="error" size="small" variant="simple">
          {{ errors.body }}
        </Message>
      </label>

      <label class="field">
        <span>Author</span>
        <Select
          v-model="form.userId"
          :options="userOptions"
          option-label="label"
          option-value="value"
          placeholder="Select an author"
          :invalid="!!errors.userId"
        />
        <Message v-if="errors.userId" severity="error" size="small" variant="simple">
          {{ errors.userId }}
        </Message>
      </label>

      <div class="actions">
        <Button label="Cancel" severity="secondary" text @click="router.back()" />
        <Button type="submit" label="Save" />
      </div>
    </form>
  </section>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 560px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
