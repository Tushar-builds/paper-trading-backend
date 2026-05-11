const userModel = require('../models/user.model');
async function getBalance(req,res){

    try{

        const user = await userModel.findById(req.user._id)

        res.json({
            balance:user.balance
        })

    }catch(error){

        res.status(400).json({error:error.message})

    }

}

async function depositMoney(req, res) {

    const user = req.user
    const { amount } = req.body

    try {

        if (!amount || amount <= 0) {
            return res.status(400).json({
                error: "Invalid deposit amount"
            })
        }

        user.balance += amount

        await user.save()

        res.status(200).json({
            message: "Deposit successful",
            balance: user.balance
        })

    } catch (error) {

        res.status(400).json({
            error: error.message
        })

    }
}
async function withdrawMoney(req, res) {

    const user = req.user
    const { amount } = req.body

    try {

        if (!amount || amount <= 0) {
            return res.status(400).json({
                error: "Invalid withdraw amount"
            })
        }

        if (amount > user.balance) {
            return res.status(400).json({
                error: "Insufficient balance"
            })
        }

        user.balance -= amount

        await user.save()

        res.status(200).json({
            message: "Withdraw successful",
            balance: user.balance
        })

    } catch (error) {

        res.status(400).json({
            error: error.message
        })

    }
}
module.exports = {getBalance, depositMoney, withdrawMoney}