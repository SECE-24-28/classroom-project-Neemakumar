import React, { useState } from "react";
import { initialState, validatePassword, styles } from "./Register";

const Register = () => {
  const [formData, setFormData] = useState(initialState);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const rules = validatePassword(formData.password);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }
    alert("✔ Registration Successful!");
  };

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center" }}>
        Welcome to <span style={{ color: "blue" }}>Aptitude Guru Hem</span>{" "}
        <span style={{ color: "red" }}>LMS</span>
      </h2>

      <form onSubmit={handleSubmit}>
        
        {/* Name Inputs */}
        <div style={styles.row}>
          <input style={styles.input} name="firstName" placeholder="First Name" onChange={handleChange} />
          <input style={styles.input} name="lastName" placeholder="Last Name" onChange={handleChange} />
        </div>

        {/* College and Year */}
        <div style={styles.row}>
          <select style={styles.input} name="college" onChange={handleChange}>
            <option>AGH B2C</option>
          </select>

          <select style={styles.input} name="passoutYear" onChange={handleChange}>
            <option>2024</option>
            <option>2025</option>
          </select>
        </div>

        {/* Department + UG/PG */}
        <div style={styles.row}>
          <input style={styles.input} readOnly value="CSE" />
          <select style={styles.input} name="ugpg" onChange={handleChange}>
            <option>UG</option>
            <option>PG</option>
          </select>
        </div>

        {/* Email */}
        <input style={styles.input} name="email" placeholder="Email" onChange={handleChange} />

        {/* Phone */}
        <div style={styles.row}>
          <select style={styles.input}><option>IND</option></select>
          <input style={styles.input} name="mobile" placeholder="Mobile Number" onChange={handleChange} />
        </div>

        {/* Password */}
        <div style={styles.row}>
          <input
            style={styles.input}
            type={showPass ? "text" : "password"}
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <button type="button" style={styles.showBtn} onClick={() => setShowPass(!showPass)}>
            {showPass ? "Hide" : "Show"}
          </button>
        </div>

        {/* Confirm Password */}
        <div style={styles.row}>
          <input
            style={styles.input}
            type={showConfirmPass ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
          />
          <button type="button" style={styles.showBtn} onClick={() => setShowConfirmPass(!showConfirmPass)}>
            {showConfirmPass ? "Hide" : "Show"}
          </button>
        </div>

        {/* Password Rules */}
        <ul>
          <li style={styles.rule(rules.length)}>Minimum 8 characters</li>
          <li style={styles.rule(rules.lowercase)}>One lowercase</li>
          <li style={styles.rule(rules.uppercase)}>One uppercase</li>
          <li style={styles.rule(rules.number)}>One number</li>
          <li style={styles.rule(rules.specialChar)}>One special char</li>
        </ul>

        <button style={styles.button} type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Register;
