import { test, expect } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import fs from 'fs';
//const { tests, expect } = require('@playwright/test');

// Basic GET request
test('GET request - fetch users', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const users = await response.json();
  expect(users).toHaveLength(10);
  expect(users[0]).toHaveProperty('name');
});
test('POST request - create new post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Tests Post',
      body: 'This is a test post',
      userId: 1
    }
  });

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(201);

  const post = await response.json();
  expect(post.title).toBe('Tests Post');
  expect(post.id).toBeDefined();
});

test('get Books from API', async ({ request }) => {
  const response = await request.get('https://library-api.postmanlabs.com/books');
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  const books = await response.json();
  // expect(books).toHaveLength(10);
});
const csvData = fs.readFileSync('post.csv', 'utf8').replace(/^\uFEFF/, '');
const records = parse(csvData, {
  columns: true,
  skip_empty_lines: true
});
records.forEach((post, index) =>{
  test(`create post ${index + 1}: ${post.title}`, async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: {
        title: post.title,
        body: post.body,
      }
      })
      expect(response.status()).toBe(201)
  })
})


  // test('Create user:${user.name', async ({ request }) => {
  //   const response = await request.post('https://jsonplaceholder.typicode.com/posts', {

  //     1
  //   }
  //   })
  // });
