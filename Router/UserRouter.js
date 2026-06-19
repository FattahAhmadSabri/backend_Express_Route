const express = require("express")

const router = express.Router()

router.get("/",(req,res)=>{
    res.status(200).json({message : "Get All users"})
})

router.post("/",(req,res)=>{
    res.status(201).json({message : "Add new user"})
})

module.exports= router