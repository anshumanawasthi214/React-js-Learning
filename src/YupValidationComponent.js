import { useFormik, Formik, Field, ErrorMessage, Form, validateYupSchema } from "formik";
import * as yup from 'yup';

export default function YupValidationComponent(){

    return (
        <div className="container-fluid">
            <h2>Register User</h2>
            <Formik 
                initialValues={
                    {
                        Username:'',
                        Email:'',
                        Age:'',
                        City:''
                    }
                }
                validationSchema={
                         yup.object({
                             Username:yup.string().min(4,'Name too short').max(10,'Name too Long').required('Name Is Required'),
                             Email:yup.string().email('Invalid Email').required('Email is Required'),
                             Age:yup.number().required('Age required'),
                             City:yup.string()
                        })   
                }
                onSubmit={
                    values=>{
                        alert(JSON.stringify(values));
                    }
                }
            >
                <Form>
                {
            <div>
                <dl>
                    <dt>Username</dt>
                    <dd><Field name="Username" type="text"></Field></dd>
                    <dd className="text-danger"><ErrorMessage name="Username"></ErrorMessage></dd>
                    <dt>Email</dt>
                    <dd><Field name="Email" type="text"></Field></dd>
                    <dd className="text-danger"><ErrorMessage name="Email"></ErrorMessage></dd>

                    <dt>Age</dt>
                    <dd><Field name="Age" type="text"></Field></dd>
                    <dd className="text-danger"><ErrorMessage name="Age"></ErrorMessage></dd>

                    <dt>City</dt>
                    <dd> <Field  name="City" as="select">
                        <option>Delhi</option>
                        <option>Hyd</option>
                        <option>Lko</option>
                        </Field></dd>
                    <dd className="text-danger"><ErrorMessage name="City"></ErrorMessage></dd>
                </dl> 
                <button>Register</button>
            </div>
               
                }
                </Form>
            </Formik>
        </div>
    )
}