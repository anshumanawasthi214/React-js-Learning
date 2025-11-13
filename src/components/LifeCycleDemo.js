import React from "react"

class SuccessComponent extends React.Component{

    componentDidMount(){
        alert('success component will render.....');
    }
    componentWillUnmount(){
        alert('Success component will unmount.....');
    }


    render(){
        return (
            <div>
            <h2>Login Success......</h2>
            </div>
        )
    }
       
}

class ErrorComponent extends React.Component{

     componentDidMount(){
        alert('Error component will render.....');
    }
    componentWillUnmount(){
        alert('Error component will unmount.....');
    }



    render(){
        return (
            <div>
            <h2>Error Occur......</h2>
            </div>
        )
    }
       
}



export default class LifeCycleDemo extends React.Component{

    constructor(props){
        super(props);
        this.state={
            userDetails:{
                Username:'john_nit',
                Password:'john@11'
            },
            formDetails:{
                Username:'',
                Password:''
            },
            result:''
        }
        this.handleUsername=this.handleUsername.bind(this);
        this.handlePassword=this.handlePassword.bind(this);
        this.handleLoginClick=this.handleLoginClick.bind(this);
    }

    handleUsername(event){
        this.setState({
            formDetails:{
                Username:event.target.value,
                Password:this.state.formDetails.Password
            }
        })
    }

    handlePassword(event){
        this.setState({
            formDetails:{
                Username:this.state.formDetails.Username,
                Password:event.target.value
            }
        })
    }

    handleLoginClick(){
        if(this.state.formDetails.Username==this.state.userDetails.Username && this.state.formDetails.Password==this.state.userDetails.Password){
            this.setState({result:<SuccessComponent/>});
        }else{
            this.setState({result:<ErrorComponent/>});
        }
    }


    render(){
        return (
            <div className="container">
                <dl>
                    <dt>Username</dt>
                    <dd><input onChange={this.handleUsername} type="text"/></dd>
                    <dt>Password</dt>
                    <dd><input onChange={this.handlePassword} type="text"/></dd>
                </dl>
                <button onClick={this.handleLoginClick}>Login</button>
                <div>
                    {this.state.result}
                </div>
            </div>
        )
    }
}