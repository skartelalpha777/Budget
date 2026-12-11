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
const create = async (req, res) => {
    const { userId, nom } = req.body;
    try {
        const categorie = await Categorie.find({ userId: userId, nom: nom.toUpperCase() })
        if (categorie.length > 0) {
            return res.status(403).json({ message: "Un utilisateur ne peut avoir deux fois la même catégorie" })
        }
        else {
            const cat = new Categorie(req.body);
            await cat.save();
            return res.status(200).json({ message: "Cactégorie créer  avec succès" })
        }

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }

}







const route = Route.Router();
route.get("/categories", get);
route.post("/categories", create);

module.exports = route;