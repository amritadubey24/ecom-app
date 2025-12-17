export default function themeReducer(state, action) {
    switch (action.type) {
        case "TOGGLE":
            return state === "light" ? "dark" : "light";
        case "LIGHT":
            return "light";
        case "DARK":
            return "dark";
        default:
            return state;
    }
}
