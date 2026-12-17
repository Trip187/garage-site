import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithGooglePopup } from "../utils/firebase";
import "bootstrap/dist/css/bootstrap.min.css";

const LoginSplit = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [signingIn, setSigningIn] = useState(false);

  const login = async () => {
    setError(null);
    setSigningIn(true);
    try {
      const result = await signInWithGooglePopup();
      console.log("Signed in user:", result.user);
      // AuthContext's onAuthStateChanged listener picks up the new
      // user automatically — we just need to leave the login page.
      navigate("/");
    } catch (err) {
      console.error("Sign-in error:", err);
      setError("Sign-in failed. Please try again.");
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <main className="container-fluid">
      <div className="row min-vh-100">
        <div className="col-md-7 d-none d-md-block p-0">
          <img
            src={`${process.env.PUBLIC_URL}/images/cargarage.avif`}
            alt="Our garage workshop"
            className="w-100 h-100 object-fit-cover"
          />
        </div>
        <div className="col-md-5 d-flex flex-column justify-content-center p-5">
          <h1 className="display-6 fw-bold">Welcome back</h1>
          <p className="text-secondary mb-4">
            Sign in to book your next service.
          </p>
          <button
            className="btn btn-dark btn-lg w-100"
            onClick={login}
            disabled={signingIn}
          >
            {signingIn ? "Signing in..." : "Sign in with Google"}
          </button>
          {error && (
            <div className="alert alert-danger mt-3 mb-0" role="alert">
              {error}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default LoginSplit;
