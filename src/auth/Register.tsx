import React, { useState } from "react";
import { registerUser } from "../services/api";

import "./auth.css";

interface RegisterProps {
  onSwitch: () => void;
}

interface FormData {
  name: string;
  email: string;
  password: string;
  cmf_password: string;
}

interface Errors {
  name?: string;
  email?: string;
  password?: string;
  cmf_password?: string;
}

const defaultData: FormData = {
  name: "",
  email: "",
  password: "",
  cmf_password: "",
};

const Register: React.FC<RegisterProps> = ({ onSwitch }) => {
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
    setErrors({});
    setMessage("");

    let newErrors: Errors = {};

    if (!formData.name) newErrors.name = "Enter your Name";
    if (!formData.email) newErrors.email = "Enter your Email";
    if (!formData.password) newErrors.password = "Enter your Password";
    if (!formData.cmf_password)
      newErrors.cmf_password = "Enter Confirm Password";

    if (formData.password !== formData.cmf_password) {
      newErrors.cmf_password = "Password not Matched";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const response = await registerUser(formData);

    if (response.status) {
      setMessage(response.message);
      setMsg_type(response.msg_type);
      setFormData(defaultData);

      if (response.msg_type === "success") {
        setTimeout(() => {
          onSwitch();
        }, 1500);
      }
    } else {
      setMessage(response.message);
      setMsg_type("danger");
    }
  };

  return (
    <div className="auth-bg d-flex align-items-center justify-content-center">
      <div className="auth-card shadow-lg">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-white">🔥 Join the Game</h2>
          <p className="text-light small">Create your sports account</p>
        </div>

        {message && (
          <div className={`alert alert-${msg_type} text-center`}>{message}</div>
        )}

        <form onSubmit={handleSubmit}>
          {errors.name && <small className="text-danger">{errors.name}</small>}
          <input
            type="text"
            name="name"
            className="form-control custom-input mb-3"
            placeholder="Username"
            value={formData.name}
            onChange={handleChange}
          />

          {errors.email && (
            <small className="text-danger">{errors.email}</small>
          )}
          <input
            type="text"
            name="email"
            className="form-control custom-input mb-3"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.password && (
            <small className="text-danger">{errors.password}</small>
          )}
          <input
            type="password"
            name="password"
            className="form-control custom-input mb-3"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          {errors.cmf_password && (
            <small className="text-danger">{errors.cmf_password}</small>
          )}
          <input
            type="password"
            name="cmf_password"
            className="form-control custom-input mb-3"
            placeholder="Confirm Password"
            value={formData.cmf_password}
            onChange={handleChange}
          />

          <button className="btn btn-sport w-100 py-2 fw-bold">
            🚀 Register
          </button>
        </form>

        <div className="text-center mt-4">
          <small className="text-light">
            Already have an account?{" "}
            <span className="switch-link" onClick={onSwitch}>
              Login
            </span>
          </small>
        </div>
      </div>
    </div>
  );
};

export default Register;
