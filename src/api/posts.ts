import type { NewPost, Post, User } from './types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  return response.json();
}

export async function fetchPosts(page: number, limit: number) {
  const response = await fetch(`${BASE_URL}/posts?_page=${page}&_limit=${limit}`);
  if (!response.ok) {
    throw new Error(`Failed to load posts: ${response.status}`);
  }
  const items: Post[] = await response.json();
  const total = Number(response.headers.get('x-total-count'));
  return { items, total };
}

export function fetchPost(id: number) {
  return request<Post>(`/posts/${id}`);
}

export function fetchUsers() {
  return request<User[]>('/users');
}

export function fetchUser(id: number) {
  return request<User>(`/users/${id}`);
}

export function createPost(post: NewPost) {
  return request<Post>('/posts', {
    method: 'POST',
    body: JSON.stringify(post),
  });
}
