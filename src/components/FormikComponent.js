import { Formik, useFormik } from "formik"
export default function FormikDemo(){

    const formik=useFormik({
        initialValues:{
            Username:'',
            Password:'',
            City:'',
            Subscribe:false
        },
        onSubmit: values=>{
            alert(`${values.Username}\nSubscription: ${(values.Subscribe==true)?"Subscribed":"Not Subscribed"}`);
        }
    })
    return (
        <div className="container-fluid">
            <form onSubmit={formik.handleSubmit}>
                <h2>Register User</h2>
                <dl>
                    <dt>User Name:</dt>
                    <dd><input type="text" onChange={formik.handleChange} name="Username" value={formik.values.Username}/></dd>
                    <dt>Password:</dt>
                    <dd><input type="password" onChange={formik.handleChange} name="Password" value={formik.values.Password}/></dd>
                    <dt>City</dt>
                    <dd>
                        <select name="City"  onChange={formik.handleChange} value={formik.values.City}>    
                            <option>Delhi</option>
                            <option>Hydrabad</option>
                            <option>Lucknow</option>
                        </select>
                    </dd>
                    <dt>Subscribe</dt>
                    <dd className="form-switch"><input className="form-check-input" name="Subscribe" checked={formik.values.Subscribe} onChange={formik.handleChange} type="checkbox"/></dd>
                </dl>
                <button>Register</button>
            </form>
        </div>
    )
}