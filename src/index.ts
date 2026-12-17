import express from 'express'
import bcrypt from 'bcrypt'
import { ContentModel, LinkModel, userModel } from "./db";
import { jwt } from 'jsonwebtoken'
import {JWT_SECRATE} from './config'
const app = express()

app.post("api/v1/signup",  async (req, res)=>{
    const email = req.body.email
    const password = req.body.password
 

    const hashedPassword = await bcrypt.hash(password, 5)
    console.log(hashedPassword)

    await userModel.create(
        email : email ,
        password : hashedPassword
    )

    res.json({
        message: "Sign-up succefull"
    })
    
})
app.post("api/v1/signin", (req, res)=>{

    const email = req.body.email
    const password = req.body.password

    const response = await userModel.find({
        email:email
    })

    if(!response){
        res.status(403).json({
            message:"User does not exist"
        })
    }

    const passwordMatch = bcrypt.compare(password, response.password)

    if(password){
        const token = jwt.sign({
            id: response._id
        }, JWT_SECRATE)
       res.json({
        token
       })
    }
    
})