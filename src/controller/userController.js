import{
    createUserService,
    getAllUsersService,
    getUserByIdService,
    UpdateUserService,
    deleteUserService ,
} from "../models/userModel.js";




const handleResponse =(res,status,message,data=null)=>{
    res.status(status).json({
      status,
      message,
      data, 

});

};
export const createUser=async(req,res,next) =>{
    const {name,email}=req.body;
    try{
        const newUser=await createUserService(name,email);
        handleResponse(res,201,"User created Successfully",newUser)
    }catch(err){
        next(err);
    }

    };

    export const getAllUsers=async(req,res,next) =>{
   
    try{
        const users=await getAllUsersService();
        handleResponse(res,200,"User fetched Successfully",users)
    }catch(err){
        next(err);
    }

    };
  export const getUserById=async(req,res,next) =>{
   
    try{
        const user=await getUserByIdService(req.params.id);
        if(!user) return handleResponse(res,404,"User not found")
        handleResponse(res,200,"User fetched Successfully",user)
    }catch(err){
        next(err);
    }

    };
    export const updateUser=async(req,res,next) =>{
         const {name,email}=req.body;
    try{
        const updatedUser=await UpdateUserService(req.params.id,name,email);
        if(!updatedUser) return handleResponse(res,404,"User not found")
        handleResponse(res,200,"User Updated Successfully",updatedUser)
    }catch(err){
        next(err);
    }

    };
    export const deleteUser=async(req,res,next) =>{
        
    try{
        const deletedUser=await UpdateUserService(req.params.id);
        if(!deletedUser) return handleResponse(res,404,"User not found")
        handleResponse(res,200,"User deleted Successfully",deletedUser)
    }catch(err){
        next(err);
    }

    };