import React from "react";
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import App from './App.jsx'
// import { CounterProvider } from "./hooks/UseContext";
import { ThemeProvider } from './context/ThemeContext.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/css/main.min.css'
import { SignupProvider } from "./context/SignupContext";
import { LoginProvider } from "./context/LoginContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";





createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <SignupProvider>
        <LoginProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </LoginProvider>
      </SignupProvider>
    </ThemeProvider>
  </React.StrictMode>

);
