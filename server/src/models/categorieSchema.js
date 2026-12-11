const mongoose = require("mongoose");

const categorieSchema = mongoose.Schema.create({

    userId: {
        type: String,
        required: true,
    },
    nom: {
        type: String,
        required: true,
        uppercase: true,
    },
    couleur: {
        type: String,
        required: false
    },

});

module.exports = mongoose.model('Categorie', categorieSchema);