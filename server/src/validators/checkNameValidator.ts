export const checkNameValidator=(data:{
    name:string,
    password:string,
})=>{
    if(!data.name || !data.password || data.name.trim().length<3){
        return{
            isValid:false,
            message:"name should be atleast 3 characters"
        }
    }else if(data.password.trim().length<3){
        return{
            isValid:false,
            message:"password must be atleast 3 characters",
        };
    }else{
        return{
            isValid:true,            
        }
    }
}