// import {test} from '@playwright/test';
// test('POST request method',async({request}) =>{ 
//     const data  = {
//                     name : "Vennela",
//                     Role :  "Sofware Developer Engineer Tester",

//     }  
//     const response = await request.post("https://reqres.in/api/users/2",{ 
//          headers :{
//             'x-api-key' : 'free_user_164a2ab78b68e52ff89bbf26583c392cfe1613b7a47ba061'
//         },
//         data:data

//     }); 
       

  
//     const statuscode = response.status();
//     console.log('statuscode',statuscode);
//     console.log("***********************");
//     const responsebody = await response.text();
//     console.log('Response Body: ',responsebody); 
//   });     

import{test} from '@playwright/test'; 
test('Post request method',async({request}) =>{ 
    const data ={
                    name : "Amma",
                    role : "Home minister"
    } 

    const response = await request.post('https://reqres.in/api/users/2',{
        headers : {
            'x-api-key' : 'free_user_164a2ab78b68e52ff89bbf26583c392cfe1613b7a47ba061'
        },
        data:data
    });
    const statuscode = response.status();
    console.log('Status Code',statuscode);
    console.log("*****************************");
    const responsebody = await response.text();
    console.log('Response Code',responsebody);
    console.log("***************************************");

});
