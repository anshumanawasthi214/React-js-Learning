
import {useState,useEffect} from 'react';

export default function EventBindingComponent(){
    const   [username,setUsername]=useState('John');

    function handleUsername(e){
        setUsername(e.target.value);
    }
    return (
        <div className='container-fluid'>
            <dl>
                <dt>Username</dt>
                <dd><input type="text"  value={username} onChange={handleUsername}/></dd>
            </dl>
            <h3>Hello ! {username}</h3>
        </div>
    )
}