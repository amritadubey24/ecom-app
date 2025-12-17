import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeButton() {
    const { theme, dispatch } = useContext(ThemeContext);

    return (
        <div className="theme-toggle-wrapper">
            <input
                type="checkbox"
                id="theme-toggle"
                className="theme-toggle-checkbox"
                checked={theme === "dark"}
                onChange={() => dispatch({ type: "TOGGLE" })}
            />
            <label htmlFor="theme-toggle" className="theme-toggle-label">
                <span className="toggle-ball"></span>
            </label>
        </div>
    );
}
