import  Router from "express";

const router = Router();

router.get('/products', (req, res) => {
    res.json({msg: 'get termékek'})
})
router.post('/products', (req, res) => {
    res.json({msg: 'termékek post'})
})
router.get('/employees', (req, res) => {
    res.send('itt lesznek a dolgozók')
})

export default router;