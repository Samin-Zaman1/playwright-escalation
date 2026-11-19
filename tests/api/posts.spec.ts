import { test, expect } from '@playwright/test';

test('GET a single post', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
});

test('POST a new post', async ({ request }) => {
    const newPost = {
        title: 'foo',
        body: 'bar',
        userId: 1,
    };
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', { data: newPost });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('foo');
    expect(body.body).toBe('bar');
    expect(body.userId).toBeDefined();
});