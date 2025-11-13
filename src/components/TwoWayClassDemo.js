import react from "react";
export default class TwoWayClassDemo extends react.Component{
    constructor(props){
        super(props)
        this.state={
            Title:'Product Details',
            Name:'Samsung TV',
            Price:5500.4,
            Stock:true,
            Cities:['Delhi','Mumbai'],
            Ratings:{rate:4.5, count:6700}
        }
    }
    render(){
        return(
            <div className="container-fluid">
                <h2>{this.state.Title}</h2>
                <dl>
                    <dt>Name:</dt>
                    <dd>{this.state.Name}</dd>
                    <dt>Price:</dt>
                    <dd>{this.state.Price}</dd>
                    <dt>Stock:</dt>
                    <dd>{(this.state.Stock==true)?"Available":"Not Available"}</dd>
                    <dt>Cities:</dt>
                    <dd>
                        <ol>
                            {
                                this.state.Cities.map(city=>
                                    <li key={city}>{city}</li>
                                )
                            }
                        </ol>
                    </dd>
                    <dt>Ratings:</dt>
                    <dd><span className="bi bi-star-fill text-success">{this.state.Ratings.rate}[{this.state.Ratings.count}] </span></dd>
                    
                </dl>
            </div>
        )
    }
}