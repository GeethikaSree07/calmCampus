import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { SurveyProvider } from "./context/SurveyContext.jsx";
import "./styles/theme.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SurveyProvider>
          <App />
        </SurveyProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);