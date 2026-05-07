import Router from 'express'
import ProductController from '../controllers/productController.js'
const router = Router()

router.get('/products', ProductController.index)

router.post('/products', ProductController.store)

router.delete('/products/:id', ProductController.delete)

router.put('/products/:id', ProductController.update)





router.patch('/products', (req, res) => {
    res.json({ msg: 'termékek PATCH' })
})


router.get('/employees', (req, res) => {
    res.send('itt lesznek a dolgozók')
})

export default router