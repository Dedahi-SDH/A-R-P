import { useState } from "react";
import Products from "./api/products";
import LoginForm from "./api/pages/LoginFrom";
import Home from "./api/pages/home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <LoginForm setLoggedIn={setLoggedIn} setUsername={setUsername} />
            }
          />
          <Route
            path="/home"
            element={<Home loggedIn={loggedIn} username={username} />}
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
