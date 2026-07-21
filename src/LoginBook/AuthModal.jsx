import React, { useState } from "react";
import Card from "./Card";
import Login from "./Login";
import Signin from "./Signin";

const AuthModal = ({ isOpen, onClose, defaultLogin = true }) => {

  const [showLogin, setShowLogin] = useState(defaultLogin);
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  if (!isOpen) return null;


  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex justify-center items-center p-4">

      <Card
        title={showLogin ? "Welcome Back 👋" : "Create Account"}
        subtitle={
          showLogin
          ? "Login to continue your journey"
          : "Join Aventra today"
        }
      >

        {
          showLogin ?

          <Login
            switchForm={() => setShowLogin(false)}
            setIsLoggedIn={setIsLoggedIn}
          />

          :

          <Signin
            switchForm={() => setShowLogin(true)}
          />

        }

      </Card>


      <button
        onClick={onClose}
        className="absolute top-5 right-8 text-white text-4xl"
      >
        ×
      </button>

    </div>
  );
};

export default AuthModal;