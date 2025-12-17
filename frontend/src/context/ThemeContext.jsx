import { createContext, useEffect, useReducer } from "react";
import themeReducer from "../reducer/themeReducer"; // ensure reducer is correct

export const ThemeContext = createContext();

// Load theme from localStorage or default to "light"
const initialState = localStorage.getItem("theme") || "light";

export function ThemeProvider({ children }) {
    const [theme, dispatch] = useReducer(themeReducer, initialState);

    useEffect(() => {
        // Save theme to localStorage
        localStorage.setItem("theme", theme);

        // Add theme to body for styling
        document.body.classList.remove(theme === "light" ? "dark" : "light");

        document.body.classList.add(theme);

    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, dispatch }}>
            {children}
        </ThemeContext.Provider>
    );
}
