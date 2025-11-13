import React,{useContext,useState} from "react"

var userDetailsContext=React.createContext(null);

export default function ContextDemo(){
    const[userDetails,setUserDetails]=useState({
        Username:'',
        Email:''
    })

    function handleUser(e){
        setUserDetails({
            Username:e.target.value,
            Email:userDetails.Email
        })
    }

     function handleEmail(e){
        setUserDetails({
            Username:userDetails.Username,
            Email:e.target.value
        })
    }

    function HandleSet(){
        setUserDetails({
            Username:userDetails.Username,
            Email:userDetails.Email
        })
    }
       
    
    return(
         <userDetailsContext.Provider value={userDetails}>
        <div className="container-fluid">
                   <h1>Site Index-{userDetails.Username }</h1>
                   <dl>
                    <dt>Username</dt>
                    <dd><input type="text" onChange={handleUser}/></dd>
                    <dt>Email</dt>
                    <dd><input type="Email" onChange={handleEmail}/></dd>
                   </dl>
                   <button onClick={HandleSet}>Set Data</button>
                   <HeaderComponent/>
        </div>
         </userDetailsContext.Provider>
    )
}

function HeaderComponent(){
    var userDetails=useContext(userDetailsContext);

    return (
        <div className="bg-info text-white" style={{height:'150px', padding:'10px'}}>
            <h2>Home-{userDetails.Username}</h2>
            <NavComponent/>
        </div>
    )
}

function NavComponent(){
     var userDetails=useContext(userDetailsContext);
    return (
        <div className="btn-toolbar bg-dark text-white justify-content-between">
            <div className="btn-group">
                <button className="btn btn-dark">Amazon</button>
            </div>
            <div className="btn-group">
                <button className="btn btn-dark">{userDetails.Email}</button>
            </div>
        </div>
    )
}