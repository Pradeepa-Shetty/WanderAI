import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css"; //  This must point to your Tailwind CSS file
import { GoogleOAuthProvider } from "@react-oauth/google";
import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router";
import CreateTrip from "./create-trip/index.jsx";
import Header from "./components/ui/custom/Header.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/create-trip",
    element: <CreateTrip />,
  },
]);
const clientId =
  "155094412357-kg2mls4tufuve92uiogvfk8pls2bvm0v.apps.googleusercontent.com"; // User's actual Google OAuth Client ID

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={clientId}>
      <Header />
      <RouterProvider router={router} />
    </GoogleOAuthProvider>
  </React.StrictMode>
);
