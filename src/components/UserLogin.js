import { useState,useEffect } from "react";
import { useCookies } from "react-cookie";
import { useCaptcha } from "../hooks/useCaptcha";

export default function UserLogin(){

    const [cookies,setCookie,removeCookie]=useCookies(['username']);
    const[userDetails,setUserDetails]=useState({
        Username:'',
        Password:''
    });
    const {code,refreshCaptcha}=useCaptcha();

    
    function handleUsername(e){
        setUserDetails({
            Username:e.target.value,
            Password:userDetails.Password
        })
    }

     function handlePassword(e){
        setUserDetails({
            Username:userDetails.Username,
            Password:e.target.value
        })
    }

    function HandleLogin(){
        setCookie("username",userDetails.Username,{path:"/",expires:new Date("2025-11-11 00:50xx" )});
        alert("Login success....");
       
    }

    function handleSignOut(){
        removeCookie("username");
        alert("Signout successfully");
    }
     
    useEffect(()=>{
        if(cookies.username==undefined){
            alert("Please login");
        }
    })

    
    

  return(
    <div className="container-fluid">
        <h2>User Login</h2>
        <dl>
            <dt>User name</dt>
            <dd><input type="text" onChange={handleUsername}/></dd>
            <dt>Password</dt>
            <dd><input type="text" onChange={handlePassword}/></dd>
            <dt>Verify Code</dt>
            <dd>{code} <button onClick={refreshCaptcha}>Generate New Code</button></dd>
            
        </dl>
        <button onClick={HandleLogin}>Login</button>
        <hr/>
        <h3>Home  <button className="btn btn-link" onClick={handleSignOut}>Signout</button></h3>
        hello: {cookies.username}
    </div>
  )
}
