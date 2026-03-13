const router = require("express").Router()
const Bill = require("../models/Bill")
const auth = require("../middleware/authMiddleware")

router.post("/", auth(["staff"]), async(req,res)=>{
    const bill = await Bill.create({
        ...req.body,
        createdBy:req.user.id
    })
    res.json(bill)
})

router.get("/", auth(["admin"]), async(req,res)=>{
    const bills = await Bill.find()
    res.json(bills)
})

module.exports = router