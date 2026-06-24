import {
  useState
} from "react";

import {
  login
} from "../services/authService";

function Login() {

  const [email,
    setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const handleLogin =
    async () => {

      try {

        await login(
          email,
          password
        );

        window.location =
          "/";

      }
      catch {

        alert(
          "Credenciales incorrectas"
        );

      }

    };

  return (

    <div
      className="
      container
      mt-5"
    >

      <h2>
        FC26 Login
      </h2>

      <input
        className="
        form-control
        mb-3"
        placeholder="Email"
        value={email}
        onChange={
          e =>
          setEmail(
            e.target.value
          )
        }
      />

      <input
        type="password"
        className="
        form-control
        mb-3"
        placeholder="Password"
        value={password}
        onChange={
          e =>
          setPassword(
            e.target.value
          )
        }
      />

      <button
        className="
        btn
        btn-primary"
        onClick={
          handleLogin
        }
      >
        Ingresar
      </button>

    </div>

  );

}

export default Login;