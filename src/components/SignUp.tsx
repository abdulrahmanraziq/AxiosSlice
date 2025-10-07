import { Formik } from "formik";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/Store";
import { userSignData } from "../store/SignSlice";
import toast from "react-hot-toast";

interface Values {
  firstName: string;
  lastName: string;
  mail: string;
  mobile: string;
  password: string;
  role: string;
}

const validationSchema = Yup.object({
  firstName: Yup.string().required("First Name is Required"),
  lastName: Yup.string().required("Last Name is Required"),
  mail: Yup.string().email("Invalid Email").required("Email Id is Required"),
  mobile: Yup.string().required("Mobile Id is Required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 character")
    .required("Password is required"),
});
function SignUp() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading, error } = useSelector(
    (state: RootState) => state.signIn
  );
  console.log('loading:', loading)
  const navigate = useNavigate();
  return (
    <div>
      <section>
        <div className="container">
          <div
            className="row justify-content-center align-items-center"
            style={{ height: "800px" }}
          >
            <div className="col-md-4">
              <Card className="p-2">
                <Card.Body>
                  <Card.Title>Signup</Card.Title>
                  <Formik
                    initialValues={{
                      firstName: "",
                      lastName: "",
                      mail: "",
                      mobile: "",
                      password: "",
                      role: "",
                    }}
                    validationSchema={validationSchema}
                    onSubmit={async (values: Values) => {
                      console.log("values:", values);
                      const resultAction = await dispatch(userSignData(values));
                      if (userSignData.fulfilled.match(resultAction)) {
                        toast.success(resultAction.payload.message);
                      }
                      navigate("/login");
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
                        <Form.Group className="mb-1">
                          <Form.Label>First Name</Form.Label>
                          <Form.Control
                            type="text"
                            id="firstName"
                            name="firstName"
                            placeholder="Enter FirstName"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.firstName}
                            isInvalid={!!errors.firstName && touched.firstName}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.firstName}
                          </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-1">
                          <Form.Label>Last Name</Form.Label>
                          <Form.Control
                            type="text"
                            id="lastName"
                            name="lastName"
                            placeholder="Enter LastName"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.lastName}
                            isInvalid={!!errors.lastName && touched.lastName}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.lastName}
                          </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-1">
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

                        <Form.Group className="mb-1">
                          <Form.Label>Mobile</Form.Label>
                          <Form.Control
                            type="text"
                            id="mobile"
                            name="mobile"
                            placeholder="Enter Mobile"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.mobile}
                            isInvalid={!!errors.mobile && touched.mobile}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.mobile}
                          </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-1">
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

                        <Form.Group className="mb-3">
                          <Form.Label>Role</Form.Label>
                          <Form.Select
                            id="role"
                            name="role"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.role}
                            isInvalid={!!errors.role && touched.role}
                          >
                            <option value="">Select Role</option>
                            <option value="User">User</option>
                            <option value="Admin">Admin</option>
                          </Form.Select>
                          <Form.Control.Feedback type="invalid">
                            {errors.role}
                          </Form.Control.Feedback>
                        </Form.Group>
                        <Button
                          variant="primary"
                          type="submit"
                          disabled={loading}
                        >
                          {loading ? "Submitting..." : "Submit"}
                        </Button>
                      </Form>
                    )}
                  </Formik>
                </Card.Body>
                <p className="mt-3 text-center">
                  Already have account <Link to="/login">Login Here</Link>
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SignUp;
