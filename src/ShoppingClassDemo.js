import React from "react";
import { CardComponent } from "./components/CardComponent";
import CardClassComponent from "./components/CardClassComponent";

export default class ShoppingClassDemo extends React.Component{
    constructor(props){
        super(props);
        this.state={
            categories: [],
            products:[]
        }
        this.handleCategoryChange=this.handleCategoryChange.bind(this);
    }

    GetCategories(){
        fetch('https://fakestoreapi.com/products/categories')
        .then(response=>response.json())
        .then(data=>{
            this.setState({
                categories: data
            })
        })
    }

    GetProducts(url){
        fetch(url)
        .then(response=>response.json())
        .then(data=>{
            this.setState({
                products: data
            })
        })
    }

    componentDidMount(){
        this.GetCategories();
        this.GetProducts('https://fakestoreapi.com/products');
    }

    handleCategoryChange(e){
            this.GetProducts(`https://fakestoreapi.com/products/category/${e.target.value}`);
    }

    render(){
        return(
                <div className="container-fluid">
                    <header className="bg-danger text-white text-center p-2">
                        <span className="bi bi-cart"></span>Shopping Cart
                    </header>
                    <section className="row">
                        <nav className="col-3">
                            <h2>Select Catagory</h2>
                            <select className="form-select" onChange={this.handleCategoryChange}>
                                                {
                                                    this.state.categories.map(category=>
                                                        <option key={category}>{category}</option>
                                                    )
                                                }
                            </select>
                        </nav>
                        <main className="col-9">
                            <div className="d-flex flex-wrap">
                                {
                                    this.state.products.map(product=>
                                      <CardComponent  key={product.id} product={product}/>
                                    )
                                }
                            </div>
                        </main>
                    </section>
                </div>
        )
    }
}