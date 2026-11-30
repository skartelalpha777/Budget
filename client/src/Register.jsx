import { useState } from "react"
import route from './assets/Route.js';


export default function Register() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
   // console.log(route);


    return (
        <>
            <div className="container">
                <div className="row">
                    <form>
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
                            <label htmlFor="id" className="form-label">Mot de passe</label>
                            <input type="password" className="form-control" id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn-solid theme-primary rounded">S'inscrire</button>
                    </form>
                </div>
            </div>
        </>
    )

}