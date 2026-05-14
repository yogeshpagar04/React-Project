import { useActionState } from "react";

export const UseActionState = () => {

  const handleLogin = async (
    prevData,
    formData
  ) => {

    const name = formData.get("name");
    const password =
      formData.get("password");

    let errors = {};

    if (!name) {
      errors.name =
        "Username is required";
    }

    if (password.length < 5) {
      errors.password =
        "Minimum 5 characters required";
    }

    if (
      Object.keys(errors).length > 0
    ) {
      return {
        errors,
        success: "",
      };
    }

    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    return {
      errors: {},
      success: "Login Successful",
    };
  };

  const [data, action, pending] =
    useActionState(handleLogin, {
      errors: {},
      success: "",
    });

  return (
    <div className="container">

      <form
        action={action}
        className="card"
      >

        <h1>Login Form</h1>

        <input
          type="text"
          name="name"
          placeholder="Enter Username"
        />

        {data?.errors?.name && (
          <span className="error-text">
            {data.errors.name}
          </span>
        )}

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
        />

        {data?.errors?.password && (
          <span className="error-text">
            {data.errors.password}
          </span>
        )}

        <button disabled={pending}>
          {
            pending
              ? "Loading..."
              : "Login"
          }
        </button>

        {data?.success && (
          <span className="success-text">
            {data.success}
          </span>
        )}

      </form>
    </div>
  );
};