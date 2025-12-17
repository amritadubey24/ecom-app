import React, { useState, useEffect } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserProfile = (props) => {
    const storedUser = JSON.parse(localStorage.getItem("user")); // logged-in user
    const userId = storedUser?._id;

    const navigate = useNavigate();

    const [state, setState] = useState({
        firstName: "",
        lastName: "",
        email: "",
        contact: "",
        errors: {},
    });

    // Pre-fill form with user data
    useEffect(() => {
        if (storedUser) {
            setState({
                firstName: storedUser.firstName,
                lastName: storedUser.lastName,
                email: storedUser.email,
                contact: storedUser.contact,
                errors: {},
            });
        }
    }, [storedUser]);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setState({
            ...state,
            [name]: value,
            errors: { ...state.errors, [name]: "" }, // reset error on change
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Simple validation
        let errors = {};
        if (!state.firstName) errors.firstName = "First name required";
        if (!state.lastName) errors.lastName = "Last name required";
        if (!state.email) errors.email = "Email required";
        if (!state.contact) errors.contact = "Contact required";

        if (Object.keys(errors).length > 0) {
            setState({ ...state, errors });
            return;
        }

        try {
            const response = await axios.put(
                `http://localhost:5000/api/auth/profile/${userId}`,
                {
                    firstName: state.firstName,
                    lastName: state.lastName,
                    email: state.email,
                    contact: state.contact,
                }
            );

            alert("Profile updated successfully!");

            // Update localStorage with latest user data
            localStorage.setItem("user", JSON.stringify(response.data.user));
            navigate('/dashboard')
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Profile update failed");
        }
    };

    return (
        <div className="register-container p-4">
            <h3 className="text-center mb-4">{props.title || "Edit Profile"}</h3>

            <Form onSubmit={handleSubmit} className="signup-form">
                <Row className="g-3">
                    <Col md={6}>
                        <Form.Label>First Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="firstName"
                            value={state.firstName}
                            onChange={handleChange}
                            placeholder="Enter your first name"
                        />
                        {state.errors.firstName && (
                            <span className="error">{state.errors.firstName}</span>
                        )}
                    </Col>

                    <Col md={6}>
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="lastName"
                            value={state.lastName}
                            onChange={handleChange}
                            placeholder="Enter your Last name"
                        />
                        {state.errors.lastName && (
                            <span className="error">{state.errors.lastName}</span>
                        )}
                    </Col>

                    <Col md={6}>
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            name="email"
                            value={state.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                        />
                        {state.errors.email && (
                            <span className="error">{state.errors.email}</span>
                        )}
                    </Col>

                    <Col md={6}>
                        <Form.Label>Contact</Form.Label>
                        <Form.Control
                            type="tel"
                            name="contact"
                            value={state.contact}
                            onChange={handleChange}
                            placeholder="Enter your contact number"
                        />
                        {state.errors.contact && (
                            <span className="error">{state.errors.contact}</span>
                        )}
                    </Col>

                    <Col xs={12} className="text-center mt-4">
                        <Button variant="primary" type="submit" className="px-5">
                            Update Profile
                        </Button>
                    </Col>
                </Row>
            </Form>
        </div>
    );
};

export default UserProfile;
