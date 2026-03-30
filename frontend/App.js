import React, { useState } from "react";
import axios from "axios";

function App() {
  const [token, setToken] = useState("");
  const [access, setAccess] = useState(null);

  const login = async (username) => {
    const res = await axios.post("http://localhost:5001/login", { username });
    setToken(res.data.token);
  };

  const check = async (action) => {
    const res = await axios.post(
      "http://localhost:5001/can-access",
      { action },
      { headers: { Authorization: token } }
    );
    setAccess(res.data.allowed);
  };

  return (
    <div>
      <h2>Login</h2>
      <button onClick={() => login("admin")}>Admin</button>
      <button onClick={() => login("partner")}>Partner</button>
      <button onClick={() => login("user")}>User</button>

      <h2>Actions</h2>
      <button onClick={() => check("view_marketplace")}>
        Marketplace
      </button>

      <button onClick={() => check("view_cosell")}>
        Co-sell
      </button>

      <h3>
        Access: {access === null ? "?" : access ? "✅ Allowed" : "❌ Denied"}
      </h3>
    </div>
  );
}

export default App;