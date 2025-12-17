import { createContext, useEffect, useReducer } from "react";
import SignupReducer from '../reducer/SignupReducer'

// Create context
export const SignupContext = createContext();

// Initial state from localStorage
const initialState =
    JSON.parse(localStorage.getItem("signupData")) || {
        firstName: "",
        lastName: "",
        email: "",
        contact: "",
        password: "",
        confirmPassword: "",
        errors: {},
    };

// Provider component
export function SignupProvider({ children }) {
    const [state, dispatch] = useReducer(SignupReducer, initialState);

    // Save to localStorage whenever state changes

    useEffect(() => {
        localStorage.setItem("signupData", JSON.stringify(state));
    }, [state]);

    return (

        <SignupContext.Provider value={[state, dispatch]}>
            {children}
        </SignupContext.Provider>
    )
}



