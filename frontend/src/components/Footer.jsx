import React from "react";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <p>© {new Date().getFullYear()} My React App. All rights reserved.</p>
            </div>
        </footer>
    );
}
