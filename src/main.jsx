import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.jsx";
import { FavoriteProvider } from "./context/FavoriteContext.jsx";
import { AppointmentProvider } from "./context/AppointmentContext.jsx";
import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/typography.css";
import "./styles/animations.css";
import "./styles/utilities.css";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <FavoriteProvider>
          <AppointmentProvider>
            <App />
          </AppointmentProvider>
        </FavoriteProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
