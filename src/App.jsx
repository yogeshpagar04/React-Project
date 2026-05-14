import { useState } from "react";
import { Register } from "./Register";
import { UseActionState } from "./UseActionState";
import "./App.css";

function App() {

  const [showLogin, setShowLogin] =
    useState(false);

  return (
    <div className="app-container">

      {
        showLogin ? (
          <UseActionState />
        ) : (
          <Register />
        )
      }

      <button
        className="switch-btn"
        onClick={() =>
          setShowLogin(!showLogin)
        }
      >
        {
          showLogin
            ? "Go To Register"
            : "Go To Login"
        }
      </button>

    </div>
  );
}

export default App;