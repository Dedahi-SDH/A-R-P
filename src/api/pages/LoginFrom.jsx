import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function LoginForm({ setLoggedIn, setUsername }) {
  const navigate = useNavigate();
  const [usernameInput, setUsernameInput] = useState();
  const [passwordInput, setPasswordInput] = useState();
  function verifyData(e) {
    e.preventDefault();
    if (usernameInput === "Admin" && passwordInput === "Admin1234") {
      setUsername(usernameInput);
      setLoggedIn(true);
      navigate("/home");
    } else {
      alert("Vos donnees sont pas correcte!");
    }
  }
  return (
    <div>
      <form onSubmit={verifyData}>
        <input
          type="text"
          value={usernameInput}
          onChange={(e) => {
            setUsernameInput(e.target.value);
          }}
        />
        <input
          type="password"
          value={passwordInput}
          onChange={(e) => {
            setPasswordInput(e.target.value);
          }}
        />
        <button type="submit">Se connecter</button>
        <p>
          Vous n'a pas du compte?<a href="#">Creer un compte</a>
        </p>
      </form>
    </div>
  );
}
