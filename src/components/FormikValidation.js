import { useFormik } from "formik";


export default function FormikValidation(){

    function VerifyUserDetails(userDetails){
            const errors={};
            if(userDetails.Username==""){
                errors.Username="Username required";
            }else if(userDetails.Username.length<3){
                errors.Username="Name is too Short";
            }
            else if(userDetails.Username.length>10){
                errors.Username="Name is too long";
            }


            if(userDetails.Age==""){
                errors.Age="Age required";
            }else if(isNaN(userDetails.Age)){
                errors.Age="Age must be a number";
            }

            if(userDetails.Email==""){
                errors.Email="Email required";
            }
            else if(userDetails.Email.indexOf("@")<=2){
                errors.Email="Invalid Email";
            }

            if (userDetails.Mobile === "") {
                errors.Mobile = "Mobile Number required";
            }else if (!/^\+91\d{10}$/.test(userDetails.Mobile)) {
                errors.Mobile = "Invalid Mobile Number";
            }

            return errors;      
    }

    const formik=useFormik({
        initialValues:{
            Username:'',
            Age:'',
            Email:'',
            Mobile:''
        },
        validate: VerifyUserDetails,
        onSubmit:values=>{
            alert(JSON.stringify(values));
        }
    }) 





    return(
        <div className="container-fluid">
            <form onSubmit={formik.handleSubmit}>
                <h2>Register User</h2>
            <dl>
                <dt>Username</dt>
                <dd><input name="Username" onChange={formik.handleChange} type="text"/></dd>
                <dd className="text-danger">{formik.errors.Username}</dd>
                <dt>Age</dt>
                <dd><input name="Age" onChange={formik.handleChange} type="text"/></dd>
                <dd className="text-danger">{formik.errors.Age}</dd>
                <dt>Email</dt>
                <dd><input name="Email" onChange={formik.handleChange} type="email"/></dd>
            <dd className="text-danger">{formik.errors.Email}</dd>
             <dt>Mobile</dt>
                <dd><input name="Mobile" onChange={formik.handleChange} type="text"/></dd>
            <dd className="text-danger">{formik.errors.Mobile}</dd>


            </dl>
            <button>Register</button>
            </form>
           
        </div>
    )
}