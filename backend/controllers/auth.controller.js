import User from "../models/user.model.js";
  import bcrypt from "bcryptjs";
import generateTokenAndSetCookies from "../utils/generateToken.js";

 export const login = async (req,res) => {
try{

const { username , password } = req.body;
// console.log(req.body , " body ")
console.log(username, password, " data ")

const user = await User.findOne({username})
const isPasswordCorrect = await bcrypt.compare(password , user?.password || "" )

if(!user || !isPasswordCorrect ) {
   return res.status(400).json({error :"invalid username or password... "})
}

 generateTokenAndSetCookies(user._id, res)

res.status(200).json({
   _id : user._id,
 fullName : user.fullName,
 username : user.username,
 profilepic : user.profilepic,
   })



}catch(error) {
   console.log(" Error in login controler ", error.message)
   res.status(500).json({error : " Internal Server Error "})
}
}

 export const signup = async (req,res) => {
try{
   let { fullName , username , gender , password , confirmPassword } = req.body;
   // console.log(password, confirmPassword, ' pass ')
   if(password !== confirmPassword) {
      return res.status(400).json({ error : " password don't matches "})
   }

const user = await User.findOne({username})

if(user) {
   return res.status(400).json({ error : "user already exists... "})
} 

const salt = await bcrypt.genSalt(10)
const hashPassword = await bcrypt.hash(password , salt )


 const boyprofilepic =`https://avatar.iran.liara.run/public/boy?username=${username}`
  const girlprofilepic =`https://avatar.iran.liara.run/public/girl?username=${username}`

const newUser = new User({
   fullName,
   username,
   password : hashPassword,
   gender,
   profilepic : gender === "male" ? boyprofilepic :girlprofilepic
})

if(newUser) {
   generateTokenAndSetCookies(newUser._id,res)
   await newUser.save();

   res.status(201).json({
      _id : newUser._id,
    fullName : newUser.fullName,
    username : newUser.username,
    profilepic : newUser.profilepic,
      })
} else {
    res.status(400).json({ error : "invalid user data...  "})

}

}catch(error) {
   console.log(" Error in signup controler ", error.message)
 res.status(500).json({error : " Internal Server Error "})
}
}

 export const logout = (req,res) => {
try{
   res.cookie("jwt", "" , { maxAge : 0 })
   res.status(200).json({message : "logged out successfully ..."})

}catch(error) {
   console.log(" Error in logout controler ", error.message)
   res.status(500).json({error : " Internal Server Error "})
  
}


}