import react from "react";
export default class TwoWayBindingInClassComponent extends react.Component{
    constructor(props){
        super(props)
        this.state={
            username:'John'
        }
        this.handleUserChange=this.handleUserChange.bind(this);
    }

    handleUserChange(e){
        this.setState({
            username:e.target.value
        })

    }
    render(){
        return(
           <div className="container-fluid">
            <h2>User Details</h2>
            <input type="text" onChange={this.handleUserChange}/>
            <br/>
            <p>Hello ! {this.state.username}</p>
           </div>
        )
    }
}