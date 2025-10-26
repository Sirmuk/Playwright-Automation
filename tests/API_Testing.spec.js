import { test, expect } from '@playwright/test';
import { request } from '@playwright/test';
import { ok } from 'assert';
import dotenv from 'dotenv';

test('Get Request', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users/2')
    expect(response.status()).toBe(200)
    const data = await response.json()
    expect(data.data.first_name).toBe('Janet')
    const userId = data.data.id
    expect(userId).toBe(2)
    console.log(await response.json())

})
test('post request', async ({ request }) => {
    const response = await request.post('https://reqres.in/api/users', {
        headers: {
            'Authorization': 'reqres-free-v1',
            // or
            'X-API-Key': 'reqres-free-v1',
            'Content-Type': 'application/json'
        },
        data: {
            name: 'SamKiarieq',
            job: 'Waweru',
            email: 'samwaweru@gmail.com'
        }
    })
    expect(response.status()).toBe(201)
    const data = await response.json()
    expect(data.data.name).toBe('SamKiarieq')
    const email = data.data.email
    expect(email).toBe('samwaweru@gmail.com')

})
test('put request', async ({ request }) => {
    const response = await request.put('https://reqres.in/api/users/2', {
        data: {
            name: 'SamKiarie',
            job: 'Waweru',
            email: 'samwaweru@gmail.com'
        }
    })
    expect(response.status()).toBe(200)
    const data = await response.json()
    expect(data.data.name).toBe('Sam')
    const email = data.data.email
    expect(email).toBe('samwaweru@gmail.com')

})
test('Delete Request', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users/2')
    expect(response.status()).toBe(200)
})