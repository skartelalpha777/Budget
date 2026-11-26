const express = require('express');
const Transactions = require('../models/transactionsSchema.js');

const findUserTranscations = async (req, res) => {

    const { userId } = req.params
    try {
        const data = await Transactions.find({ userId: userId })
        if (data.length > 0) {
            return res.status(200).json(data);
        }
        else {
            return res.status(404).json({ message: "Aucune donée trouvé" })
        }
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

const findTranscations = async (req, res) => {

    try {
        const data = await Transactions.find();
        if (data.length > 0) {
            return res.status(200).json(data);
        }
        else {
            return res.status(404).json({ message: "Aucune donée trouvé" })
        }
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

const route = express.Router()
route.get("/transactions/", findTranscations);
route.get("/transactions/:userId", findUserTranscations);
module.exports = route;