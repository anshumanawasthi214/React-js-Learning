import { useFetchData } from "../hooks/useFetchData"

export default function CustomHookDemo(){

    const {data}=useFetchData("https://fakestoreapi.com/products");


    
     // Show loading while data is undefined
    if (!data) return <p>Loading...</p>;
    return (
        <div className="container-fluid">
            <h2>products</h2>
            {
                <ol>
                    {
                        data.map(product=>
                            <li>{product.title}</li>
                        )
                    }
                </ol>
            }

        </div>
    )
}