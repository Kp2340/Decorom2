import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";

// Remove static build-time prerender head tags before React 19 + react-helmet-async
// hoist live route metadata, preventing duplicate <title>, <meta>, canonical & JSON-LD.
document.querySelectorAll('[data-prerender="true"]').forEach((el) => el.remove());
document.documentElement.classList.remove("js-hydrating");

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
