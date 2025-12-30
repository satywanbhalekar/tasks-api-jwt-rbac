import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    if (!form.email || !form.password) {
      return setMsg({ type: "error", text: "Email and password are required" });
    }

    try {
      const res = await api.post("/auth/login", form);
      login(res.data.data);
      navigate("/dashboard");
    } catch (err) {
      setMsg({ type: "error", text: err?.response?.data?.message || "Login failed" });
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-5 col-lg-4 mt-5">
          <div className="card shadow">
            <div className="card-body p-4">
              <h2 className="card-title text-center mb-4">Login</h2>

              {msg.text && (
                <div className={`alert ${msg.type === "error" ? "alert-danger" : "alert-success"}`} role="alert">
                  {msg.text}
                </div>
              )}

              <form onSubmit={onSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={form.email}
                    onChange={onChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    className="form-control"
                    placeholder="Password"
                    value={form.password}
                    onChange={onChange}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100 mb-3">
                  Login
                </button>
              </form>

              <p className="text-center mb-0">
                New user? <Link to="/register" className="text-decoration-none">Register</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

