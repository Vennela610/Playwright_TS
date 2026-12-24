import{test} from '@playwright/test'; 
test('Chaining Request test',async({request}) =>{ 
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
    // Extract id from Response body 
    const responsejson = await response.json();
    const id = responsejson.id;
    console.log('Extracted ID',id);
    console.log("************************");
    // Delete the extracted id from response body 
    let deleteResponse = await request.delete(`https://reqres.in/api/users/${id}`,{
        headers : {
            'x-api-key' : 'free_user_164a2ab78b68e52ff89bbf26583c392cfe1613b7a47ba061'
        }
    }); 
    const deleteStatuscode = deleteResponse.status(); 
    console.log('DeleteStatus Code: ',deleteStatuscode);
    console.log("**************************************");
    const deleteResponseBody = await deleteResponse.text();
    console.log('Delete Response body: ',deleteResponseBody);
    console.log("***************************************");



});