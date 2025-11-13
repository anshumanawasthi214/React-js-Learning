import * as yup from "yup";
import { useFormik } from "formik";
export default function FormikValidationUsingYupLibrary(){

    const formik=useFormik({
        initialValues:{
            Username:'',
            Email:'',
            Age:0,
            Mobile:''
        },
        validationSchema:yup.object({
            Username:yup.string()
                       .required('Username is Required')
                       .min(4,'Name too Short')
                       .max(10,'Name too Long'),
            
            Email:yup.string()
                     .required('Email id is Required')
                     .email('Invalid Email'),
            Age:yup.number()
                   .required('Age is required'),
            Mobile:yup.string()
                      .required('Mobile Number is required')
                      
                   


        }),
        onSubmit:values=>{
            alert(JSON.stringify(values));
        }

    })


    return (
 <div className="container-fluid">
            <form onSubmit={formik.handleSubmit}>
                <h2>Register User</h2>
            <dl>
                <dt>Username</dt>
                <dd><input {...formik.getFieldProps("Username")} name="Username" type="text"/></dd>
                <dd className="text-danger">{formik.errors.Username}</dd>
                <dt>Age</dt>
                <dd><input {...formik.getFieldProps("Age")} name="Age" type="number"/></dd>
                <dd className="text-danger">{formik.errors.Age}</dd>
                <dt>Email</dt>
                <dd><input{...formik.getFieldProps("Email")}  name="Email" type="email"/></dd>
            <dd className="text-danger">{formik.errors.Email}</dd>
             <dt>Mobile</dt>
                <dd><input {...formik.getFieldProps("Mobile")} name="Mobile"  type="text"/></dd>
            <dd className="text-danger">{formik.errors.Mobile}</dd>


            </dl>
            <button>Register</button>
            </form>
           
        </div>

    )
}