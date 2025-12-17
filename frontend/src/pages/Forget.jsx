import React, { useState } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Forget = () => {
    const [state, setState] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        error: "",
        success: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setState({ ...state, [name]: value, error: "", success: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { email, password, confirmPassword } = state;

        if (!email || !password || !confirmPassword) {
            setState({ ...state, error: "All fields are required" });
            return;
        }

        if (password !== confirmPassword) {
            setState({ ...state, error: "Passwords do not match" });
            return;
        }

        try {
            await axios.put("http://localhost:5000/api/auth/reset-password", {
                email,
                password,
                confirmPassword,
            });

            setState({ ...state, success: "Password updated successfully!", error: "" });
            navigate("/login");
        } catch (err) {
            setState({
                ...state,
                error: err.response?.data?.message || "Error updating password",
                success: "",
            });
        }
    };

    return (
        <div className="register-container p-4">
            <h3 className="text-center mb-4">Reset Password</h3>

            <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                    <Col md={12}>
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            name="email"
                            value={state.email}
                            onChange={handleChange}
                            placeholder="Enter your registered email"
                        />
                    </Col>

                    <Col md={12}>
                        <Form.Label>New Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="password"
                            value={state.password}
                            onChange={handleChange}
                            placeholder="Enter new password"
                        />
                    </Col>

                    <Col md={12}>
                        <Form.Label>Confirm Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="confirmPassword"
                            value={state.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm new password"
                        />
                    </Col>

                    {state.error && <Col xs={12} className="text-danger">{state.error}</Col>}
                    {state.success && <Col xs={12} className="text-success">{state.success}</Col>}

                    <Col xs={12} className="text-center mt-4">
                        <Button variant="primary" type="submit" className="px-5">
                            Reset Password
                        </Button>
                    </Col>
                </Row>
            </Form>
        </div>
    );
};

export default Forget;
