export default function LoginReducer(state, action) {
    switch (action.type) {
        case "SET_FIELD":
            return { ...state, [action.field]: action.value };

        case "SET_ERRORS":
            return { ...state, errors: action.errors };

        case "CLEAR_ERROR":
            return { ...state, errors: { ...state.errors, [action.field]: "" } }

        case "LOGIN_SUCCESS":
            return { email: "", password: "", errors: {}, isLoggedIn: true };

        case "LOGOUT":
            return { ...state, isLoggedIn: false, email: "", password: "" };

        default:
            return state;
    }
}
