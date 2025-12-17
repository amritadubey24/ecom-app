import React, { useContext } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";
import axios from "axios";

const Login = (props) => {

    const { state, dispatch } = useContext(LoginContext);

    const navigate = useNavigate();


    const handleChange = (e) => {
        const { name, value } = e.target;


        dispatch({ type: "SET_FIELD", field: name, value });
        dispatch({ type: "CLEAR_ERROR", field: name });

    }

    const validationForm = () => {
        let errors = {};

        if (!state.email.trim()) {
            errors.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(state.email)) {
            errors.email = "Invalid email format";
        }

        // Password validation
        if (!state.password.trim()) {
            errors.password = "Password is required";
        } else if (state.password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }

        dispatch({ type: "SET_ERRORS", errors });

        return Object.keys(errors).length === 0;
    }

    // handel submit for check user 

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validationForm()) return;

        try {
            const response = await axios.post("http://localhost:5000/api/auth/login", {
                email: state.email,
                password: state.password,
            });
            if (response.data.user) {
                localStorage.setItem("user", JSON.stringify(response.data.user));
                dispatch({ type: "LOGIN_SUCCESS", payload: response.data.user });
                alert("Login Successfully");
                navigate("/dashboard");
            }

        } catch (err) {
            console.error("Login error:", err.response?.data?.message || err.message);
            alert(err.response?.data?.message || "Invalid Email & Password");
        }
    }
    return (
        <>
            <div className="register-container p-4">
                <h3 className="text-center mb-4">{props.title}</h3>

                <Form onSubmit={handleSubmit} className="signup-form">
                    <Row className="g-3">
                        <Col md={12}>
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                name="email"
                                value={state.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                            />
                            {state.errors.email && <span className="error">{state.errors.email}</span>}
                        </Col>

                        <Col md={12}>
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                value={state.password}
                                onChange={handleChange}
                            />
                            {state.errors.password && <span className="error">{state.errors.password}</span>}
                        </Col>


                        <Col xs={12} className="text-center mt-4">
                            <Button variant="primary" type="submit" className="px-5">
                                login
                            </Button>
                        </Col>


                    </Row>
                </Form>
                <Row> <Col xs={12} className="text-center mt-4">
                    <p>
                        Don't have an account? please&nbsp;
                        <Link to="/register">Sign Up</Link>
                    </p>
                </Col></Row>
            </div>
        </>
    )
}

export default Login
