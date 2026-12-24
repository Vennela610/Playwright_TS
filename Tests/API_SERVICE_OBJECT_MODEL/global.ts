import {APIRequestContext} from '@playwright/test';
export class Global{
    constructor(public request: APIRequestContext){
        //**********************Test Data ********************/ 
       
    } 
    protected getUrl : string = "https://reqres.in/api/users/2";
    protected posturl : string = "https://reqres.in/api/users";
    protected deleteUrl : string = "https://reqres.in/api/users/2";

    // Headers 
    protected headers = {
        'x-api-key' : "free_user_164a2ab78b68e52ff89bbf26583c392cfe1613b7a47ba061",
        'content-type' : "application/json"
    }; 
    // Data for POST request 
    data = {
        name : "Vennela",
        job : "Trainer"
    };
}