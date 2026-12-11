import route from "./assets/Route";
import { useQuery } from "@tanstack/react-query";

const getTransactions = async () => {
    const url = route["transactions"] + "6afc56995c6f040148f798c9"; //plus tard, mettre l'id du user connecté
    const response = await fetch(url);
    if (response.ok) {
        const result = await response.json();
        console.log(result);
        return result;
    }
    else {
        throw new Error(`Response status: ${response.status}`);
    }
}
export default function Transations() {

    const { data: transactions, isLoading, error, isError } =
        useQuery({
            queryKey: ['transactions'],
            queryFn: getTransactions
        })

    if (isLoading) {
        return <div>CHargement...</div>
    }
    if (isError) {
        return <div>{error.message}</div>
    }


    return (
        <>
            <div className="container">
                <div className="row">

                    <h1> Transactions</h1>
                    <p> Gérez et filtré toutes vos entrée et sortie d'argent</p>
                </div>
                <div className="main-sub row align-items-center pt-5">


                    <ul>
                        {transactions.map(element => {
                            return <li key={element._id}> {element.type}</li>
                        })}
                    </ul>
                    <table id="mytable" className="table align-middle mb-0 bg-white">
                        <thead className="bg-light">
                            <tr className="header-row">

                                <th>Description</th>
                                <th>Catégorie</th>
                                <th>Montant</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map(element => {

                            return    <tr>

                                    <td>
                                        <p className="fw-bold fw-normal mb-1">{element.description}</p>
                                    </td>
                                    <td>
                                        <span className="badge bg-success rounded-pill d-inline">{element.categorieId}</span>
                                    </td>
                                    <td>
                                        <span>
                                            <a className="btn avatar-button rounded-circle overflow-hidden p-0 m-0 d-inline-flex">
                                                <span
                                                    data-v-0a07f886=""
                                                    className="avatar-span border-0 d-inline-flex align-items-center justify-content-center text-white text-uppercase text-nowrap font-weight-normal"
                                                ></span>
                                            </a>
                                        </span>
                                        Jeff Kingly
                                    </td>

                                    <td>
                                        <div>
                                            <span>01/2/2023</span>
                                            <p className="time text-muted mb-0">
                                                06:30 <span className="fw-bold">am</span>
                                            </p>
                                        </div>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            className="btn btn-link btn-sm btn-rounded text-primary"
                                        >
                                            <i className="me-1 action-icon bi bi-file-earmark-richtext text-primary"></i>
                                            Preview Form
                                        </button>
                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>

                </div>
            </div>
        </>
    )



}