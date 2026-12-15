// import {test} from '@playwright/test';
// test.beforeAll(async () =>{ 
//     console.log("application opened"); 


// });
// test.afterAll(async() =>{ 
//     console.log("Application closed");

// }); 
// test('TC001_test',async() =>{ 
//     console.log("Login Completed");

// });
// test('TC002_test',async() =>{ 
//     console.log("Logout Completed");

// });



import {test} from '@playwright/test';
test.beforeEach(async () =>{ 
    console.log("application opened"); 


});
test.afterEach(async() =>{ 
    console.log("Application closed");

}); 
test('TC001_test',async() =>{ 
    console.log("Login Completed");

});
test('TC002_test',async() =>{ 
    console.log("Logout Completed");

});