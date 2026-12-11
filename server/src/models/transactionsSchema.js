const mongoose = require("mongoose");

const transactionsSchemas = mongoose.Schema.create({

    userId: {
        type: String,
        required: true
    },
    categorieId: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true,
        lowercase: true,
    },
    montant: {
        type: Number,
        required: true
    },
    description: {
        type: String
    },
    date: {
        type: String,
        format: Date,
        required: true
    },
    tags: {
        type: Array,
        maxLength: 5,
        required: false
    },

},
    { timestamps: true });

module.exports = mongoose.model('Transaction', transactionsSchemas);