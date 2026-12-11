const base = import.meta.env.VITE_CLIENT_URL;

const route = {
    "login": base + "/auth/login",
    "register": base + "/auth/register",
    "transactions": base + "/transactions/"
}

export default route;