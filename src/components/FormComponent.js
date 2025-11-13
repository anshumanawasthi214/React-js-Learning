import react, { useState } from "react"
export default function FormComponent(){
    const[users]=useState([
        {UserId:'John'},
        {UserId:'John12'},
        {UserId:'David'},
        {UserId:'john_it'}
    ]);
    const [userMsg,setUserMsg]=useState('');
    const[isUserValid,setUserValid]=useState(false);
    const[pwdMsg,setpwdMsg]=useState('');
    const[pwdStrength,setpwdStrength]=useState('');
    const[cityMsg,setCityMsg]=useState('');
    const[userDetails,setUserDetails]=useState({UserId:'', Password:'', City:''});
    function verifyUserId(e){
        for(var user of users){
            if(user.UserId==e.target.value){
                 setUserMsg('User Id is Taken- Try another ID');
                 setUserValid(false);
                 break;
            }
            else{
                setUserMsg('User Id available');
                if(e.target.value==" "){
                    setUserValid(false);
                }else{
                    setUserValid(true);
                }
               
            }
        }

    }
    function hideUserMsg(e){
        if(e.target.value==" "){
            setUserMsg('User Id Required');
        }else{
            if(isUserValid==true){
                setUserMsg('');
        }
        }
       
        
    }
    
    function VerifyPassword(e){
        if(e.target.value.match(/(?=.*[A-Z])\w{4,10}/)){
            setpwdMsg("Strong Password");
            setpwdStrength("Strong");
        }
        else{
            if(e.target.value.length<4){
                setpwdMsg("Poor Password");
                setpwdStrength("Poor");
            }
            else{
                setpwdMsg("Good Password");
                setpwdStrength("Good");
            }
        }
    }

    function hidePwdMsg(){
        setpwdMsg('');
        
    }

    function verifyCity(e){
        if(e.target.value=="no city"){
            setCityMsg("Please Select City");
        }else{
            setCityMsg('');
        }
        setUserDetails({
            UserId:userDetails.UserId,
            Password:userDetails.Password,
            City:e.target.value
        })
    }

    function handleUserChange(e){
        setUserDetails({
            UserId:e.target.value,
            Password:userDetails.Password,
            City:userDetails.City
        }
        )
    }

    function handlePasswordChange(e){
        setUserDetails({
            UserId:userDetails.UserId,
            Password:e.target.value,
            City:userDetails.City
        }
        )
    }

    function RegisterClick(){
        alert(JSON.stringify(userDetails));
    }

    return (

        <div className="container-fluid">
            <h2>Register User</h2>
            <dl>
                <dt>User Id</dt>
                <dd><input type="text" onChange={handleUserChange} onBlur={hideUserMsg} onKeyUp={verifyUserId}/></dd>
                <dd className={isUserValid==true?'text-success':'text-danger'}>{userMsg}</dd>
                <dt>Passwrod</dt>
                <dd><input type="password" onChange={handlePasswordChange} onBlur={hidePwdMsg} onKeyUp={VerifyPassword}/></dd>
                <dd className={pwdStrength=="Strong"?'text-success':pwdStrength=="Good"?'text-warning':'text-danger'}>{pwdMsg}</dd>
                <dt>Select Your City</dt>
                <dd><select onChange={verifyCity}>
                        <option value="no city">Select City</option>
                        <option >Delhi</option>
                        <option >Hydrabad</option>
                    </select></dd>
                <dd className="text-danger">{cityMsg}</dd>

            </dl>
            <button onClick={RegisterClick}>Register</button>
        </div>
    )
}