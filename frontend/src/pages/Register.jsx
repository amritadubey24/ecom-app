import React, { useContext } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";
import { SignupContext } from "../context/SignupContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = (props) => {
    const [state, dispatch] = useContext(SignupContext);

    const navigate = useNavigate();

    // input change handler

    const handelChange = (e) => {
        const { name, value } = e.target;
        dispatch({ type: "SET_FIELD", field: name, value });
        dispatch({ type: "CLEAR_ERROR", field: name, value })
    };


    // form validation  


    const validationForm = () => {
        const errors = {};
        if (!state.firstName.trim()) {
            errors.firstName = "First Name required";
        } else if (state.firstName.trim().length < 3) {
            errors.firstName = "First name must be at least 3 characters";
        }

        if (!state.lastName.trim()) errors.lastName = "Last Name required";

        if (!state.contact.trim()) {
            errors.contact = "Contact required";
        } else if (!/^[6-9]\d{9}$/.test(state.contact)) {
            errors.contact = "Enter a valid 10-digit mobile number"
        }
        if (!state.email.trim()) {
            errors.email = "Email required";
        } else if (state.email.trim().length < 5) {
            errors.email = "Email must be at least 5 characters";
        }
        if (!state.password.trim()) {
            errors.password = "Password is required";
        } else if (state.password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        } else if (!/[A-Z]/.test(state.password)) {
            errors.password = "At least one uppercase letter required (A-Z)";
        } else if (!/[a-z]/.test(state.password)) {
            errors.password = "At least one lowercase letter required (a-z)";
        } else if (!/[0-9]/.test(state.password)) {
            errors.password = "At least one number required (0-9)";
        }
        if (state.confirmPassword.trim() === "") {
            errors.confirmPassword = "Please confirm your password";
        } else if (state.password !== state.confirmPassword) {
            errors.confirmPassword = "Passwords do not match";
        }

        dispatch({ type: "SET_ERRORS", errors });
        return Object.keys(errors).length === 0;
    }

    // submit handler
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validationForm()) {
            try {
                const payload = {
                    firstName: state.firstName,
                    lastName: state.lastName,
                    email: state.email,
                    contact: state.contact,
                    password: state.password
                };

                const response = await axios.post("http://localhost:5000/api/auth/signup", payload);
                console.log("Payload:", response);

                alert("User Signup successful!");

                dispatch({ type: "RESET_FORM" });

                navigate('/login');

            } catch (error) {
                console.log("signup error", error);
                console.log(error.response); // logs status code & server message
                alert(error.response?.data?.message || "signup failed");
            }

        }
    };


    return (
        <div className="register-container p-4">
            <h3 className="text-center mb-4">{props.title}</h3>

            <Form onSubmit={handleSubmit} className="signup-form">
                <Row className="g-3">
                    <Col md={6}>
                        <Form.Label>First Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="firstName"
                            value={state.firstName}
                            onChange={handelChange}
                            placeholder="Enter your first name"
                        />
                        {state.errors.firstName && <span className="error">{state.errors.firstName}</span>}
                    </Col>
                    <Col md={6}>
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="lastName"
                            value={state.lastName}
                            onChange={handelChange}
                            placeholder="Enter your Last name"
                        />
                        {state.errors.lastName && <span className="error">{state.errors.lastName}</span>}
                    </Col>

                    <Col md={6}>
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            name="email"
                            value={state.email}
                            onChange={handelChange}
                            placeholder="Enter your email"
                        />
                        {state.errors.email && <span className="error">{state.errors.email}</span>}
                    </Col>

                    <Col md={6}>
                        <Form.Label>Contact</Form.Label>
                        <Form.Control
                            type="tel"
                            name="contact"
                            value={state.contact}
                            onChange={handelChange}
                            placeholder="Enter your contact number"
                        />
                        {state.errors.contact && <span className="error">{state.errors.contact}</span>}
                    </Col>

                    <Col md={6}>
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="password"
                            value={state.password}
                            onChange={handelChange}
                        />
                        {state.errors.password && <span className="error">{state.errors.password}</span>}
                    </Col>

                    <Col md={6}>
                        <Form.Label>Confirm Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="confirmPassword"
                            value={state.confirmPassword}
                            onChange={handelChange}
                            placeholder="Re-enter password"
                        />
                        {state.errors.confirmPassword && <span className="error">{state.errors.confirmPassword}</span>}
                    </Col>

                    <Col xs={12} className="text-center mt-4">
                        <Button variant="primary" type="submit" className="px-5">
                            Register
                        </Button>
                    </Col>


                </Row>
            </Form>
            <Row> <Col xs={12} className="text-center mt-4">
                <p>
                    If you already have an account, please&nbsp;
                    <Link to="/login">Login</Link>
                </p>
            </Col></Row>
        </div>
    );
};

export default Register;
