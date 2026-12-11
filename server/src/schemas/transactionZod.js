const z = require("zod");

const transactionZod = z.object({
    userId: z.string(),
    categorieId: z.string(),
    type: z.string().toLowerCase(),
    montant: z.number(),
    description: z.string(),
    date: z.date(),
    tags: z.array().max(5, "Maximum 5 éléments dans le tableau"),
});
// Rend tous les champs optionnels pour la mise à jour (edit)--> patch
const updateTransactionZod = transactionZod.partial();

module.exports = { transactionZod, updateTransactionZod };