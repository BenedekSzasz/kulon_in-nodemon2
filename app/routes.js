import  Router from "express";

const router = Router();

router.get('/products', (req, res) => {
    res.json({msg: 'itt lesznek a termékek'})
})
router.get('/employees', (req, res) => {
    res.send('itt lesznek a dolgozók')
})

export default router;