import { defineComponent, h } from 'vue';
import { RouterView, createMemoryHistory, createRouter } from 'vue-router';
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query';
import PrimeVue from 'primevue/config';
import { flushPromises, mount } from '@vue/test-utils';

import { routes } from '@/router';

export function jsonResponse(data: unknown, init: ResponseInit = {}) {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { 'Content-Type': 'application/json', ...init.headers },
    ...init,
  });
}

export async function mountPage(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes });
  router.push(path);
  await router.isReady();

  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const wrapper = mount(defineComponent({ render: () => h(RouterView) }), {
    global: {
      plugins: [router, PrimeVue, [VueQueryPlugin, { queryClient }]],
    },
  });
  await flushPromises();

  return { wrapper, router, queryClient };
}
