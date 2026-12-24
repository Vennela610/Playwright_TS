import { test, expect } from '@playwright/test';
import { general } from '../API_SERVICE_OBJECT_MODEL/general';

test('POST request - Create user', async ({ request }) => {
    const obj = new general(request);
    const response = await obj. POSTREQ();

    console.log(response.status());
    console.log("**************************");
    const responseBody = await response.text();
    console.log(responseBody);
    console.log("*****************");
    expect(response.status()).toBe(200);
});