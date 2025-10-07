import { Formik } from "formik";
import * as Yup from "yup";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store/Store";
import {userLogin} from '../store/LoginSlice';
import toast from 'react-hot-toast';

interface Values {
  mail: string;
  password: string;
}

const validationSchema = Yup.object({
  mail: Yup.string().email("Invalid Email").required("Email Id is Required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 character")
    .required("Password is required"),
});
function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  return (
    <section>
      <div className="container">
        <div
          className="row justify-content-center align-items-center"
          style={{ height: "600px" }}
        >
          <div className="col-md-4">
            <Card className="p-2">
              <Card.Body>
                <Card.Title>Login</Card.Title>
                <Formik
                  initialValues={{ mail: "", password: "" }}
                  validationSchema={validationSchema}
                  onSubmit={async (values: Values) => {
                    console.log("values:", values);
                    const resultAction = await dispatch(userLogin(values));
                    if(userLogin.fulfilled.match(resultAction)){
                      toast.success(resultAction.payload.message);
                    }
                    navigate('/dashboard');
                  }}
                >
                  {({
                    values,
                    handleChange,
                    handleSubmit,
                    handleBlur,
                    touched,
                    errors,
                  }) => (
                    <Form onSubmit={handleSubmit}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control
                          type="email"
                          id="mail"
                          name="mail"
                          placeholder="Enter email"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values.mail}
                          isInvalid={!!errors.mail && touched.mail}
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.mail}
                        </Form.Control.Feedback>
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                          type="password"
                          id="password"
                          name="password"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Password"
                          value={values.password}
                          isInvalid={!!errors.password && touched.password}
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.password}
                        </Form.Control.Feedback>
                      </Form.Group>
                      <Button variant="primary" type="submit">
                        Submit
                      </Button>
                    </Form>
                  )}
                </Formik>
              </Card.Body>
              <p className="mt-3 text-center">
                Don't have an account? <Link to="/signup">Register here</Link>
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
