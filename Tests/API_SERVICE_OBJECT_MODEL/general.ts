import{Global}from './global';
export class general extends Global{ 
    // GET Request 
    async getREQ(){
        return await this.request.get(this.getUrl,
            {
                headers : this.headers 
            }); 

    } 
    // POST request 
    async POSTREQ(){
        return await this.request.post(this.posturl,
            {
                headers : this.headers,
                data : this.data
        });
    } 
    // Delete request 
    async deleteREQ(){
        return await this.request.delete(this.deleteUrl,{
            headers : this.headers
        });
    }

}