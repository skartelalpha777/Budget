const mongoose = require("mongoose");

const categorieSchema = mongoose.Schema.create({

    userId: {
        type: Number,
        required: true,
    },
    nom: {
        type: String,
        required: true,
    },
    couleur: {
        type: String,
        required: false
    },

});

module.exports = mongoose.model('Categorie', categorieSchema);