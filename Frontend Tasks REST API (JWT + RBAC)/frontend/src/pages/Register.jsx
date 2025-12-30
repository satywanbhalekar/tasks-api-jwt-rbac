import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../auth/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.name || !form.email || !form.password) return "All fields are required";
    if (!form.email.includes("@")) return "Email is invalid";
    if (form.password.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    const error = validate();
    if (error) return setMsg({ type: "error", text: error });

    try {
      const res = await api.post("/auth/register", form);
      // backend returns: { success, data: { token, user }, message }
      login(res.data.data);
      setMsg({ type: "success", text: "Registered successfully" });
      navigate("/dashboard");
    } catch (err) {
      setMsg({ type: "error", text: err?.response?.data?.message || "Register failed" });
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-5 col-lg-4 mt-5">
          <div className="card shadow">
            <div className="card-body p-4">
              <h2 className="card-title text-center mb-4">Register</h2>

              {msg.text && (
                <div className={`alert ${msg.type === "error" ? "alert-danger" : "alert-success"}`} role="alert">
                  {msg.text}
                </div>
              )}

              <form onSubmit={onSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Name"
                    value={form.name}
                    onChange={onChange}
                    required
                  />
                </div>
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
                    minLength={6}
                  />
                  <div className="form-text">Password must be at least 6 characters</div>
                </div>
                <button type="submit" className="btn btn-primary w-100 mb-3">
                  Create account
                </button>
              </form>

              <p className="text-center mb-0">
                Already have an account? <Link to="/login" className="text-decoration-none">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

