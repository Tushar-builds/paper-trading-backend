const { body, validationResult } = require("express-validator")

const validateTrade = [
    body("symbol").isString().notEmpty(),
    body("quantity").isInt({ min: 1 }),

    (req,res,next)=>{
        const errors = validationResult(req)

        if(!errors.isEmpty()){
            return res.status(400).json({errors:errors.array()})
        }

        next()
    }
]

module.exports = validateTrade