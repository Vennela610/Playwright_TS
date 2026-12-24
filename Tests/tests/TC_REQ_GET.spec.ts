import {test} from '@playwright/test';
test('GET',async({request}) =>{
    const response = await request.get('https://reqres.in/api/users/3', 
        {
            headers : {
                'x-api-key' : 'free_user_164a2ab78b68e52ff89bbf26583c392cfe1613b7a47ba061'
            }
        }
    );   
    const statuscode = response.status();
    console.log('Status Code',statuscode);
    console.log("**********************************");

    const responsebody = await response.text();
    console.log('ResponseBody',responsebody); 
    console.log("***********************************");
}); 


// API Key : Permssion to communicate required key (reqres.in referr that website ,do login you will get API Key) \
// Functional Automation : done by using Page reference : Page.goto(""); ,page.click(); 
// API automation : API testing done by using APIRequesrContextPage reference 


