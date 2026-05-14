import { useState } from "react";
import "./App.css";

export const SimpleValidation = () => {

  const [name, setName] = useState("");
  const [nameErr, setNameErr] = useState("");

  const [password, setPassword] = useState("");
  const [passErr, setPassErr] = useState("");

  const handleName = (event) => {

    const value = event.target.value;

    setName(value);

    if (!value) {
      setNameErr("Username is required");
    } else if (value.length > 5) {
      setNameErr(
        "Only 5 characters allowed"
      );
    } else {
      setNameErr("");
    }
  };

  const handlePassword = (event) => {

    const value = event.target.value;

    setPassword(value);

    let regex = /^[A-Z0-9]+$/;

    if (!value) {
      setPassErr("Password is required");
    } else if (!regex.test(value)) {
      setPassErr(
        "Only A-Z and numbers allowed"
      );
    } else if (value.length < 5) {
      setPassErr(
        "Minimum 5 characters required"
      );
    } else {
      setPassErr("");
    }
  };

  const handleSubmit = (event) => {

    event.preventDefault();

    if (!nameErr && !passErr && name && password) {
      alert("Login Successful");
    }
  };

  return (
    <div className="container">

      <form
        className="card"
        onSubmit={handleSubmit}
      >

        <h1>Login Validation</h1>

        <input
          className={nameErr ? "error" : ""}
          type="text"
          value={name}
          onChange={handleName}
          placeholder="Enter Username"
        />

        {nameErr && (
          <span className="error-text">
            {nameErr}
          </span>
        )}

        <input
          className={passErr ? "error" : ""}
          type="password"
          value={password}
          onChange={handlePassword}
          placeholder="Enter Password"
        />

        {passErr && (
          <span className="error-text">
            {passErr}
          </span>
        )}

        <button
          disabled={
            nameErr ||
            passErr ||
            !name ||
            !password
          }
        >
          Login
        </button>

      </form>
    </div>
  );
};