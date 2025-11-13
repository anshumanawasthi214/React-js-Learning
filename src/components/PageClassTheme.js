import { useState } from "react"

export default function PageClassTheme(){

    const [theme,setTheme]=useState('')

   function handleThemeChange(e)
    {
        if(e.target.checked){
            setTheme('bg-dark text-white p-2 w-25')
        }
        else{
            setTheme('bg-light text-dark p-2 w-25')
        }
            
    }

    return (
        <div className="container-fluid">
            <div className={theme}>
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