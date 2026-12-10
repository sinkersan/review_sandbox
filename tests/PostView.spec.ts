import { describe, expect, it, vi } from 'vitest';

import { jsonResponse, mountPage } from './utils';

function mockApi(postId: number) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => {
      if (url.includes('/users/')) {
        return jsonResponse({ id: 1, name: 'Leanne Graham' });
      }
      return jsonResponse({
        id: postId,
        userId: 1,
        title: `Post ${postId}`,
        body: '<b>Important</b> text',
      });
    }),
  );
}

describe('PostView', () => {
  it('shows the post and its author', async () => {
    mockApi(1);
    const { wrapper } = await mountPage('/posts/1');

    expect(wrapper.text()).toContain('Post 1');
    expect(wrapper.text()).toContain('Leanne Graham');
    expect(wrapper.html()).toContain('<b>Important</b>');
  });

  it('shows the next post', async () => {
    mockApi(2);
    const { wrapper } = await mountPage('/posts/2');

    expect(wrapper.text()).toContain('Post 2');
  });

  it('shows an error when the post is not found', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Not found')));
    const { wrapper } = await mountPage('/posts/999');

    expect(wrapper.text()).toContain('Post not found');
  });
});
