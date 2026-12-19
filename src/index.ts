import express from 'express'
import bcrypt from 'bcrypt'
import { userMiddleware } from './middleware.js';
import { contentModel, LinkModel, userModel } from "./db";
import { jwt } from 'jsonwebtoken'
import { JWT_SECRATE } from './config'
const app = express()

app.post("api/v1/signup", async (req, res) => {
    const email = req.body.email
    const password = req.body.password


    const hashedPassword = await bcrypt.hash(password, 5)
    console.log(hashedPassword)

    await userModel.create(
        email : email,
        password : hashedPassword
    )

    res.json({
        message: "Sign-up succefull"
    })

})
app.post("api/v1/signin", (req, res) => {

    const email = req.body.email
    const password = req.body.password

    const response = await userModel.find({
        email: email
    })

    if (!response) {
        res.status(403).json({
            message: "User does not exist"
        })
    }

    const passwordMatch = bcrypt.compare(password, response.password)

    if (password) {
        const token = jwt.sign({
            id: response._id
        }, JWT_SECRATE)
        res.json({
            token
        })
    }

})

app.post("api/v1/content", userMiddleware, async (req, res) => {
    const type = req.body.type;
    const link = req.body.link;
    const tag = []

    await contentModel.create({
        type,
        link,
        title: req.body.title,
        userId: req.userId,
        tag: []
    })

    res.json({
        message: "Content added"
    })
})

app.get("api/v1/content", userMiddleware, (req, res) => {
    const userId = req.userId;
    const content = await contentModel.find({
        userId: userId
    }).populate("userID", "username")
    res.json({
        content
    })
})
app.delete("api/v1/content", userMiddleware, (req, res) => { })
app.post("api/v1/sharelink", (req, res) => { })