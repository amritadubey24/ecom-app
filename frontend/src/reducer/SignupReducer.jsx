// Reducer function

export default function signupReducer(state, action) {
    switch (action.type) {
        case "SET_FIELD":
            return { ...state, [action.field]: action.value };
        case "SET_ERRORS":
            return { ...state, errors: action.errors };
        case "CLEAR_ERROR":
            return { ...state, errors: { ...state.errors, [action.field]: "" } }
        case "RESET_FORM":
            return {
                firstName: "",
                lastName: "",
                email: "",
                contact: "",
                password: "",
                confirmPassword: "",
                errors: {}
            };
        default:
            return state;
    }
}