import { useState,useEffect } from "react";

export default function ShoppingComponentTwoWayBinding(){


    const [categories,setCategories]=useState([]);
    const [products,setProducts]=useState([]);
    const [cartItems,setCartItems]=useState([]);
    const [itemsCount,setItemsCount]=useState(0);

    function LoadCategories(){
        fetch('https://fakestoreapi.com/products/categories')
        .then(response=>response.json())
        .then(data=>{
            data.unshift('all');
            setCategories(data);
        })
    }

    function LoadProducts(url){
        fetch(url)
        .then(response=>response.json())
        .then(data=>{
            setProducts(data);
        })
    }
    
    useEffect(()=>{
        LoadCategories();
        LoadProducts(`https://fakestoreapi.com/products`);
    },[cartItems.length])


    function handleCategoryChange(e){
        if(e.target.value=='all'){
            LoadProducts('https://fakestoreapi.com/products');
        }
        else{
            LoadProducts(`https://fakestoreapi.com/products/category/${e.target.value}`);
        }
       
    }

    function handleAddToCart(e){
        const id=e.target.id;

        fetch(`https://fakestoreapi.com/products/${id}`)
        .then(response=>response.json())
        .then(data=>{
        const updatedCart=[...cartItems,data];
        setCartItems(updatedCart);
        setItemsCount(updatedCart.length);
           
        })
       
    }
    function getItemsCount(){
        setItemsCount(cartItems.length);
    }

    function deleteItemsFromCart(e){
        const id=parseInt(e.target.id);
        const updateCart=cartItems.filter(item=>item.id!=id);
        setCartItems(updateCart);
        setItemsCount(updateCart.length);
        alert("Item Deleted Successfully");

    }
    function deleteAllItems(){
       setCartItems([]);
       setItemsCount(0);
       alert(" all items deleted successfully");
        
    }
    return (
        <div className="container-fluid mt-1">
        <header className="bg-danger text-white text-center p-2">
            <h1><span className="bi bi-cart"></span>Shopping Home</h1>
        </header> 
        <section className="row mt-1" >
            <nav className="col-2">
                    <div>
                        <label>Select a Category</label>
                        <div>
                            <select onChange={handleCategoryChange} className="form-select">
                            {
                                categories.map(category=>
                                    <option key={category}>{category}</option>
                                )
                            }
                            </select>
                        </div>
                    </div>
            </nav>
            <main className="col-6 d-flex flex-wrap overflow-auto" style={{height:'600px'}}>
                       { products.map(products=>
                        <div key={products.id} className="card m-2 p-2" style={{width:"200px"}}>
                            <img src={products.image} className="card-image-top" height="150"/>
                            <div className="card-header" style={{height:'160px'}}>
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
                            <div className="card-footer">
                                <button id={products.id}  onClick={handleAddToCart} className="btn btn-danger w-100">
                                <span className="bi bi-cart4"></span>Add to Cart
                                </button>
                                
                            </div>
                       </div> 
                            )}

            </main>
            <aside className="col-4">
                            <button className="btn btn-warning w-100">
                                <span className="bi bi-cart3">[{itemsCount}]Your cart items</span>
                            </button>
                             <table className="w-100">
                <thead className="table-hover">
                    <tr>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Preview</th>
                        <th><button className="btn btn-danger" onClick={deleteAllItems}><span className="bi bi-trash">Delete All</span></button></th>
                    </tr>
                </thead>
                <tbody>
                    
                    {
                        cartItems.map(item=>
                            <tr key={item.id}>
                                <td>{item.title}</td>
                                <td>{item.price}</td>
                                <td><img src={item.image} width="50" height="50"/></td>
                                <td><button id={item.id} className="btn btn-danger" onClick={deleteItemsFromCart}><span className="bi bi-trash">Remove</span></button></td>
                                
                            </tr>
                          
                          
                            
                        )
                       
                    }
                   
                </tbody>
            </table>
            </aside>
           
        </section>
        </div>

    );
}