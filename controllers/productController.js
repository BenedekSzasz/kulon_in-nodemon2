
const ProductController = {
    index(req, res){
        res.status(200)
        res.json({msg: `Ez már a kontrollerből fut!`})
    },
    store(req, res){
        if(!req.body.name){
            res.status(400)
            res.json({
                success: false,
                message: 'Bad request - Rossz kérés',
                error: `error`
            })
        }
        res.json({msg: `Üdv: ` + req.body.name})
    },
    update(req, res){
        if(!req.params.id || !req.body.name){
            res.status(400)
            res.json({
                success: false,
                message: 'Rossz kérés'
            })
        }
        res.json({
            success: true,
            message: 'Sikeres módosítás'
        })
    },
    delete(req, res) {
        if(!req.params.id){
            res.status(400)
            res.json({
                success: false,
                message: 'Kötelező az ID'
            })
        }
        
        res.json({
            success: true,
            msg : `Törlés lesz....` + req.params.id,
            valami: `valami`
        })
    }
}

export default ProductController