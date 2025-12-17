import React, { useContext } from "react";
import { Link } from "react-router-dom";
import ThemeButton from "./ThemeButton";
import { LoginContext } from "../context/LoginContext";
import SearchBar from "./SearchBar";

export default function Header() {
    const { state } = useContext(LoginContext);
    const { isLoggedIn } = state;

    return (
        <header className="header">
            <nav className="navbar navbar-expand-lg">
                <div className="container">
                    {/* Logo */}
                    <Link className="navbar-brand logo" to="/">
                        Logo
                    </Link>

                    {/* Toggle Button (Hamburger Icon) */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Collapsible Menu */}
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link" to="/product">Product</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/about">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>
                            <li className="nav-item">
                                {isLoggedIn ? (
                                    <Link className="nav-link" to="/dashboard">Dashboard</Link>
                                ) : (
                                    <Link className="nav-link" to="/register">Login/Signup</Link>
                                )}
                            </li>
                        </ul>

                        {/* Right Section (Search + Theme Toggle) */}
                        <ul className="navbar-nav ms-lg-3 align-items-center right-nav">
                            <li className="nav-item">
                                <SearchBar />
                            </li>
                            <li className="nav-item ms-2">
                                <ThemeButton />
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}
