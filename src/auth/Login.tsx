import React, { useState } from "react";
import { loginUser } from "../services/api";

import "./auth.css";

interface LoginProps {
  setCurrentUser: (user: any) => void;
  onSwitch: () => void;
}

interface FormData {
  email: string;
  password: string;
}

interface Errors {
  email?: string;
  password?: string;
}

const defaultData: FormData = {
  email: "",
  password: "",
};

const Login: React.FC<LoginProps> = ({ setCurrentUser, onSwitch }) => {
  const [formData, setFormData] = useState<FormData>(defaultData);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>("");
  const [msg_type, setMsg_type] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    let newErrors: Errors = {};

    if (!formData.email) newErrors.email = "Email must enter";
    if (!formData.password) newErrors.password = "Password must enter";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const response = await loginUser(formData);

    if (response.status) {
      localStorage.setItem("currentUser", JSON.stringify(response.user));
      setMessage(response.message);
      setMsg_type(response.msg_type);
      setCurrentUser(response.user);
      setFormData(defaultData);
    } else {
      setMessage(response.message);
      setMsg_type(response.msg_type);
    }
  };

  return (
    <div className="auth-bg d-flex align-items-center justify-content-center">
      <div className="auth-card shadow-lg">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-white">🏆 Welcome Back</h2>
          <p className="text-light small">Login to continue your game</p>
        </div>

        {message && (
          <div className={`alert alert-${msg_type} text-center`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <input
              type="text"
              name="email"
              className="form-control custom-input"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <small className="text-danger">{errors.email}</small>
            )}
          </div>

          <div className="form-group mb-3">
            <input
              type="password"
              name="password"
              className="form-control custom-input"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && (
              <small className="text-danger">{errors.password}</small>
            )}
          </div>

          <button className="btn btn-sport w-100 py-2 fw-bold">
            ⚡ Login
          </button>
        </form>

        <div className="text-center mt-4">
          <small className="text-light">
            Don't have an account?{" "}
            <span className="switch-link" onClick={onSwitch}>
              Register
            </span>
          </small>
        </div>
      </div>
    </div>
  );
};

export default Login;