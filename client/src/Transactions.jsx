import { useEffect } from "react";

export default function Transations({ transactions, setTransactions }) {

    useEffect(() => {

        const getData = async () => {

            const url = "http://localhost:2500/api/users";
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response status: ${response.status}`);
                }

                const result = await response.json();
                console.log(result);
                setTransactions(result);
                console.log(transactions);
            } catch (error) {
                console.error(error.message);
            }
        };

        getData();

    }, [])

    return (
        null 
    )

}