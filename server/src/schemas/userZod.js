const z = require("zod");

const userZod = z.object({
    email: z.string().trim().lowercase().email("Email invalide"),
    passwordHash: z.string().trim().min(4, "Le mot de passe doit au moins contenir 8 carracteres"),
});

module.exports = userZod;