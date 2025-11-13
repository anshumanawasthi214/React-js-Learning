import { useState,useEffect } from "react";

export default function ShoppingComponent(){

    const [categories,setCategories]=useState([]);
    const [products,setProducts]=useState([]);


    function LoadCategories(){
        fetch('http://fakestoreapi.com/products/categories')
        .then(respones=>respones.json())
        .then(data=>{
            data.unshift('All');
            setCategories(data);
        })
    }

    function LoadProducts(){
        fetch('http://fakestoreapi.com/products')
        .then(response=>response.json())
        .then(data=>{
            setProducts(data);
        })
    }
    
    useEffect(()=>{
        LoadCategories();
        LoadProducts();
    },[])





    return (
        <div className="container-fluid">
        <header className="bg-danger text-white text-center p-2">
            <h1><span className="bi bi-cart"></span>Shopping Home</h1>
        </header> 
        <section className="row ">
            <nav className="col-3">
                    <div>
                        <label>Select a Category</label>
                        <div>
                            <select className="form-select">
                            {
                                categories.map(category=>
                                    <option key={category}>{category.toUpperCase()}</option>
                                )
                            }
                            </select>
                        </div>
                    </div>
            </nav>
            <main className="col-9 d-flex flex-wrap overflow-auto" style={{height:'600px'}}>
                       { products.map(products=>
                        <div key={products.id} className="card m-2 p-2 w-25">
                            <img src={products.image} className="card-image-top" height="150"/>
                            <div className="card-header">
                                <p>{products.title}</p>
                            </div>
                            <div className="card-body">
                                <dl>
                                    <dt>Price</dt>
                                    <dd>{products.price}</dd>
                                    <dt>Rating</dt>
                                    <dd>
                                        <span className="bi bi-start-fill text-success"></span>
                                        {products.rating.rate}<span>[{products.rating.count}]</span>
                                    </dd>
                                </dl>
                            </div>
                       </div> 
                            )}

            </main>
        </section>
        </div>

    );
}