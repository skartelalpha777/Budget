import { useEffect, useState } from "react"
import route from './assets/Route.js';


export default function Register() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [token, setToken] = useState('');

    const toConnect = async (e) => {
        e.preventDefault();
        let url = route.login;
        console.log(url)
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ "email": email, "passwordHash": password })
            });

            if (!response.ok) {
                throw new Error(`Erreur HTTP : ${response.status}`);
            }
            const data = await response.json();
            setToken(data.token);
            console.log(data);
        } catch (error) {
            console.error(error.message);
        }
    }

    return (
        <>
            <div className="container">
                <div className="row">
                    <form onSubmit={toConnect}>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input type="email" className="form-control" id="email" aria-describedby="emailHelp"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value)
                                }}
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Mot de passe</label>
                            <input type="password" className="form-control" id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn-solid theme-primary rounded">Se connecter</button>
                    </form>
                </div>
            </div>
        </>
    )

}