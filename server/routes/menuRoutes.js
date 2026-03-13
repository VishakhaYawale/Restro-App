const router = require("express").Router()
const Menu = require("../models/Menu")
const auth = require("../middleware/authMiddleware")

router.post("/", auth(["admin"]), async(req,res)=>{
    const menu = await Menu.create(req.body)
    res.json(menu)
})

router.get("/", async(req,res)=>{
    try {
        const menu = await Menu.find()
        res.json(menu)
    } catch (error) {
        res.status(500).json({msg:"Server Error"})
    }
})


router.post("/add",async(req,res)=>{
    try {
        const{name,price,image}=req.body

        const newMenu=new Menu({name,price,image})
        await newMenu.save()
        res.json(newMenu)
    } catch (error) {
        res.status(500).json({msg:"Server Error"})
    }
})

router.put("/update/:id",async(req,res)=>{

    try {
        const{name,price,image}=req.body

        const updated=await Menu.findByIdAndUpdate(req.params.id,{name,price,image},{new:true})
    } catch (error) {
        res.status(500).json({msg:"Server Error"})
    }

})

router.delete("/delete/:id", async (req, res) => {
  try {
    await Menu.findByIdAndDelete(req.params.id);
    res.json({ msg: "Menu item deleted" });
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
});




module.exports = router