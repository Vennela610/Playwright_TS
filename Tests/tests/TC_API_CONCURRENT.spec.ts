// API Concurrent : The main objective of api testing is to confirming the request & response are working correctly or not 
// ata time we are able to send a one request only 
// now we need to send multiple requests to the server 
// for suppose I want to send 50 requests to the server 
// now exactly how the server is behaving 
// Is it able to give all the resposne for that particluar response 

// Best eexample is AMAzon : In amazon or flipkart any of new mobile model or particluar product is relasing,so they will mention that particluar details
// so on that time multiple server will be connected to the same server 
// So at that time how that server is responding 

// now as per understanding total requests is : 20 
// now all the 20 requests needs to send at a time and same time 
// do for that particular purpose we are taking Promise.all() method 
// so beacuse of multiple requests we are taking arrays concepts 
// all that multiple requests will be assigned to one array 
// then will get a response 
// will use for loop : to get statuscode & data (individual) 

import { test } from '@playwright/test';

test('Concurrent request test', async ({ request }) => {
    const totalRequest = 20;
    const responses = await Promise.all(
        Array.from({ length: totalRequest }, async () => {
            return request.get('https://reqres.in/api/users/2', {
                headers: {
                    'x-api-key': 'free_user_164a2ab78b68e52ff89bbf26583c392cfe1613b7a47ba061'
                }
            });
        })
    );

    console.log("*********************************");
    for (let i = 0; i < responses.length; i++) {
        const statuscode = responses[i].status();
        console.log(statuscode, "of", i);
        console.log("*****************************");
        const responsebody = await responses[i].text();
        console.log('Response Body', responsebody);
        console.log("********************");
    }
});
