import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./routes/context/AuthContext";
import Navbar from "./routes/components/navigation-component";
import HomePage from "./routes/components/homepage-component";
import Login from "./routes/components/login-component";
import BookingComponent from "./routes/components/booking-component";
import Confirmation from "./routes/components/confirmation-component";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={process.env.PUBLIC_URL}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/booking" element={<BookingComponent />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
