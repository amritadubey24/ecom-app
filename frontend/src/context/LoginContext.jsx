import { createContext, useEffect, useReducer } from "react";
import LoginReducer from "../reducer/LoginReducer";

export const LoginContext = createContext();
const savedState = JSON.parse(localStorage.getItem("LoginState"));



const initialState = savedState || {
    email: "",
    password: "",
    isLoggedIn: false,
    errors: {},
};


export function LoginProvider({ children }) {
    const [state, dispatch] = useReducer(LoginReducer, initialState);

    useEffect(() => {
        localStorage.setItem("LoginState", JSON.stringify(state));

    }, [state]);

    return (

        <LoginContext.Provider value={{ state, dispatch }}>
            {children}
        </LoginContext.Provider>
    )
} 