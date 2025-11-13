import { useState } from "react";

export default function DataBindingComponent(){

   
        return (
                <div className="container">
                    <h2>User Details</h2>
                   Username: 

                   <input type="text" value={username}/>
                    <br/>
                     Hello ! {username}
                </div>
        );
}