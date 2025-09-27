import { Router } from "express";
const router = Router()

//creamos aqui una funccion de flecha
router.get("/", (req, res) =>{
    res.render("index")
})

router.get("/contactanos" , (req, res) => {
    res.render("contactanos")
})

export default router 