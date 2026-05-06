import  Router from "express";

const router = Router();

router.get('/products', (req, res) => {
    res.json({msg: 'get termékek'})
})
router.post('/products', (req, res) => {
    res.json({msg: 'termékek post'})
})
router.put('/products', (req, res) => {
    res.json({msg: 'termékek put'})
})
router.patch('/products', (req, res) => {
    res.json({msg: 'termékek patch'})
})
router.delete('/products', (req, res) => {
    res.json({msg: 'termékek delete'})
})
router.delete('/employees', (req, res) => {
    res.send('itt lesznek a dolgozók')
})

export default router;