import { useState,useEffect } from "react"


export default function ReactHookDemo(){


    const[msg,setMsg]=useState();

    function handleSuccessLinks(){
        setMsg(<SuccessComponent/>);
    }
    
    function handleErrorMessages(){
        setMsg(<ErrorComponent/>);
    }





    return (

        <div className="container-fluid">
                <button onClick={handleSuccessLinks}>Success</button>
                <button onClick={handleErrorMessages}>Error</button>
                <hr/>
                <div>
                    {msg}
                </div>


        </div>


    )
}

function SuccessComponent(){
    useEffect(()=>
    {
        alert('Success component will mount .....');
        return (()=>{
            alert('Success component will unmount......');
        })
    },[])
    return (
        <div>
            <h2>Success ..........</h2>
        </div>
    )
}

function ErrorComponent(){
    useEffect(()=>
    {
        alert('Error component will mount .....');
        return (()=>{
            alert('Error component will unmount......');
        })
    },[])
    return (
        <div>
            <h2>Error Message ..........</h2>
        </div>
    )
}