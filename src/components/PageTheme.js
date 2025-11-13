import { useState } from "react"

export default function PageTheme(){

    const [theme,setTheme]=useState({})

   function handleThemeChange(e)
    {
        if(e.target.checked){
            setTheme({
                backgroundColor:'black',
                color:'white',
                width:'100%',
                height:'100%'
            })
        }
        else{
            setTheme({
                backgroundColor:'white',
                color:'black',
                 width:'100%',
                height:'100%'
            })
        }
            
    }

    return (
        <div className="container-fluid">
            <div style={theme}>
 <h2>User Login</h2>
            <div className="form-switch">
                <input onChange={handleThemeChange}className="form-check-input" type="checkbox"/>
            </div>
            <dl>
                <dt>UserName:</dt>
                <dd><input type="text"/></dd>
                 <dt>Passwrod:</dt>
                <dd><input type="password"/></dd>
            </dl>
            <button>Login</button>
        </div>
    </div>
           
    )
}