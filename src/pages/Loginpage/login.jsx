import styles from "./login.module.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isFormValid =
    emailRegex.test(email.trim()) &&
    password.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Login Successful");
      console.log(email);
      console.log(password);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <h1>Welcome Back</h1>
        <p>Login to continue</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {errors.email && (
            <p className={styles.error}>{errors.email}</p>
          )}

          <div className={styles.passwordContainer}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className={styles.eyeButton}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          {errors.password && (
            <p className={styles.error}>{errors.password}</p>
          )}

          <button
            type="submit"
            className={styles.button}
            disabled={!isFormValid}
          >
            Login
          </button>
        </form>

        <p className={styles.signup}>
          Don't have an account?{" "}
          <Link to="/register" className={styles.link}>
            Sign Up
          </Link>
        </p>

        <p className={styles.homeText}>
          Go to{" "}
          <Link to="/" className={styles.link}>
            Home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;