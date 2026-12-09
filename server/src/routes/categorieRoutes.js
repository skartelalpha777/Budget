const Categorie = require('../models/categorieSchema');
const Route = require('express');

const get = async (req, res) => {

    try {
        const categories = await Categorie.find()
        if (categories.length > 0) {
            return res.status(200).json({ categories })
        }
        else {
            return res.status(404).json({ message: "Aucune catégorie trouvé" })
        }

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }

}







const route = Route.Router();
route.get("/categories", get);

module.exports = route;