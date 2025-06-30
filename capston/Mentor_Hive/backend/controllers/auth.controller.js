const userService=require("../services/auth.service");
const httpStatus=require("../util/httpStatus");
const tokenService=require("../services/token.service");

const signUp=async(req,res)=>{
    const{name,email,password,username,role}=req.body;
    const user=await userService.createUser({
        name,
        email,
        username,
        password,
        role,
    });
    const userObj = user.toObject();
    delete userObj.password;

    return res.status(httpStatus.created).json({
        message:"Account created successfully",
        user:userObj,
    })

}

const signIn=async(req,res)=>{
    const {email,password}=req.body;
    const user=await userService.loginUserWithEmailAndPassword(email,password);

    const token=await tokenService.generateAuthTokens(user);
    user.password=undefined;

    res.status(httpStatus.ok).json({
        message:"user signed in successfully",
        token,
        user,
    })
}

module.exports={signIn,signUp};