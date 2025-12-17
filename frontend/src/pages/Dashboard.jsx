import React, { useContext } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";

const Dashboard = () => {
    const { state, dispatch } = useContext(LoginContext);
    const { isLoggedIn, user } = state; // user object from context
    const navigate = useNavigate();

    // Fallback to localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        dispatch({ type: "LOGOUT" });
        localStorage.removeItem("user"); // clear stored user
        navigate("/login");
    };

    // Redirect if not logged in
    if (!isLoggedIn) {
        navigate("/login");
        return null;
    }

    // Use user from context first, then localStorage, then fallback
    const currentUser = user || storedUser;

    return (
        <>
            <h2>Hello! {currentUser?.firstName || "Guest"}</h2>
            <ul>
                <li> <Link to='/user-profile'>Go to User Profile</Link></li>
                <li><Link to='/user-forget'>Forget Password</Link></li>
                <li> <button
                    className="btn btn-link nav-link"
                    onClick={handleLogout}
                >
                    Logout
                </button></li>
            </ul>


            {/* <Link to='/admin/user-list'>Go to User Profile</Link> */}

        </>
    );
};

export default Dashboard;
