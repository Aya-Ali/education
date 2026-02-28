import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000";

export default function Auth() {
  const [form, setForm] = useState({ username: "", password: "", firstname: "", lastname: "", email: "" });

  const handleRegister = async () => {
    const res = await axios.post(`${API_URL}/register`, form);
    localStorage.setItem("jwt", res.data.token);
    // alert("Registered! UserId: " + res.data.userId);
  };

  const handleLogin = async () => {
    const res = await axios.post(`${API_URL}/login`, { username: form.username, password: form.password });
    localStorage.setItem("jwt", res.data.token);
    localStorage.setItem("moodleToken", res.data.moodleToken);
    alert("Logged in!");
  };

  return (
    <div>
      <input placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} />
      <input placeholder="Password" type="password" onChange={e => setForm({...form, password: e.target.value})} />
      <input placeholder="First Name" onChange={e => setForm({...form, firstname: e.target.value})} />
      <input placeholder="Last Name" onChange={e => setForm({...form, lastname: e.target.value})} />
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
      <button onClick={handleRegister}>Register</button>
      <button className="bg-red-500" onClick={handleLogin}>Login</button>
    </div>
  );
}
