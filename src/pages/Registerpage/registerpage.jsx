import styles from "./register.module.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import axios from "axios";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [errors, setErrors] = useState({});

  const nameRegex = /^[A-Za-z\s]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  const validateForm = (
    nameValue,
    emailValue,
    passwordValue,
    confirmPasswordValue
  ) => {
    const newErrors = {};

    // Name
    if (!nameValue.trim()) {
      newErrors.name = "Name is required.";
    } else if (nameValue.trim().length < 3) {
      newErrors.name =
        "Name must be at least 3 characters.";
    } else if (!nameRegex.test(nameValue.trim())) {
      newErrors.name =
        "Name can only contain letters and spaces.";
    }

    // Email
    if (!emailValue.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(emailValue.trim())) {
      newErrors.email =
        "Enter a valid email address.";
    }

    // Password
    if (!passwordValue.trim()) {
      newErrors.password = "Password is required.";
    } else if (!passwordRegex.test(passwordValue)) {
      newErrors.password =
        "Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character.";
    }

    // Confirm Password
    if (!confirmPasswordValue.trim()) {
      newErrors.confirmPassword =
        "Please confirm your password.";
    } else if (
      passwordValue !== confirmPasswordValue
    ) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name: fieldName, value } = e.target;

    const updatedName =
      fieldName === "name" ? value : name;

    const updatedEmail =
      fieldName === "email" ? value : email;

    const updatedPassword =
      fieldName === "password"
        ? value
        : password;

    const updatedConfirmPassword =
      fieldName === "confirmPassword"
        ? value
        : confirmPassword;

    if (fieldName === "name") {
      setName(value);
    }

    if (fieldName === "email") {
      setEmail(value);
    }

    if (fieldName === "password") {
      setPassword(value);
    }

    if (fieldName === "confirmPassword") {
      setConfirmPassword(value);
    }

    const newErrors = validateForm(
      updatedName,
      updatedEmail,
      updatedPassword,
      updatedConfirmPassword
    );

    setErrors(newErrors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm(
      name,
      email,
      password,
      confirmPassword
    );

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
  const response = await axios.post(
    "http://localhost:5000/api/auth/register",
    {
      name,
      email,
      password,
    }
  );

  alert(response.data.message);

  setName("");
  setEmail("");
  setPassword("");
  setConfirmPassword("");
  setErrors({});

} catch (error) {
  alert(error.response.data.message);
}

    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setErrors({});
  };

  const isFormValid =
    Object.keys(
      validateForm(
        name,
        email,
        password,
        confirmPassword
      )
    ).length === 0;
      return (
    <div className={styles.container}>
      <div className={styles.registerBox}>
        <h1>Create Account</h1>
        <p>Register to continue</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className={styles.input}
            value={name}
            onChange={handleChange}
          />

          {errors.name && (
            <p className={styles.error}>{errors.name}</p>
          )}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            className={styles.input}
            value={email}
            onChange={handleChange}
          />

          {errors.email && (
            <p className={styles.error}>{errors.email}</p>
          )}

          {/* Password */}
          <div className={styles.passwordContainer}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className={styles.input}
              value={password}
              onChange={handleChange}
            />

            <button
              type="button"
              className={styles.eyeButton}
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <FiEyeOff />
              ) : (
                <FiEye />
              )}
            </button>
          </div>

          {errors.password && (
            <p className={styles.error}>
              {errors.password}
            </p>
          )}

          {/* Confirm Password */}
          <div className={styles.passwordContainer}>
            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              name="confirmPassword"
              placeholder="Confirm Password"
              className={styles.input}
              value={confirmPassword}
              onChange={handleChange}
            />

            <button
              type="button"
              className={styles.eyeButton}
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
            >
              {showConfirmPassword ? (
                <FiEyeOff />
              ) : (
                <FiEye />
              )}
            </button>
          </div>

          {errors.confirmPassword && (
            <p className={styles.error}>
              {errors.confirmPassword}
            </p>
          )}

          <button
            type="submit"
            disabled={!isFormValid}
            className={styles.button}
          >
            Register
          </button>
        </form>

        <p className={styles.loginText}>
          Already have an account?{" "}
          <Link
            to="/login"
            className={styles.link}
          >
            Login
          </Link>
        </p>

        <p className={styles.homeText}>
          Go to{" "}
          <Link
            to="/"
            className={styles.link}
          >
            Home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;