import Button from "../button/button";
import styles from "./ContactForm.module.css";
import { MdMessage, MdEmail } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { useState } from "react";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [errors, setErrors] = useState({});

  const nameRegex = /^[A-Za-z\s]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateForm = (nameValue, emailValue, textValue) => {
    const newErrors = {};

    // Name
    if (!nameValue.trim()) {
      newErrors.name = "Name is required.";
    } else if (nameValue.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters.";
    } else if (!nameRegex.test(nameValue.trim())) {
      newErrors.name = "Name can only contain letters and spaces.";
    }

    // Email
    if (!emailValue.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(emailValue.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    // Message
    if (!textValue.trim()) {
      newErrors.text = "Message is required.";
    } else if (textValue.trim().length < 10) {
      newErrors.text = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    validateForm(value, email, text);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    validateForm(name, value, text);
  };

  const handleTextChange = (e) => {
    const value = e.target.value;
    setText(value);
    validateForm(name, email, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validateForm(name, email, text);

    if (!isValid) return;

    console.log("Message Sent Successfully");
    console.log(name);
    console.log(email);
    console.log(text);

    setName("");
    setEmail("");
    setText("");
    setErrors({});
  };

  const isFormValid =
    Object.keys(errors).length === 0 &&
    name !== "" &&
    email !== "" &&
    text !== "";

  return (
    <div className={`${styles.container} container`}>
      <div className={styles.formsection}>
        <div className={styles.top_btn}>
          <Button text="VIA SUPPORT CHAT" icon={<MdMessage />} />
          <Button text="VIA CALL" icon={<IoCallSharp />} />
        </div>

        <Button
          isOutline={true}
          text="VIA EMAIL FORM"
          icon={<MdEmail />}
        />

        <form onSubmit={handleSubmit}>
          <div className={styles.mainform}>
            <label htmlFor="name">Name</label>

            <input
              type="text"
              name="name"
              value={name}
              onChange={handleNameChange}
            />

            {errors.name && (
              <p className={styles.error}>{errors.name}</p>
            )}
          </div>

          <div className={styles.mainform}>
            <label htmlFor="email">E-mail</label>

            <input
              type="email"
              name="email"
              value={email}
              onChange={handleEmailChange}
            />

            {errors.email && (
              <p className={styles.error}>{errors.email}</p>
            )}
          </div>

          <div className={styles.mainform}>
            <label htmlFor="text">Message</label>

            <textarea
              name="text"
              rows="6"
              value={text}
              onChange={handleTextChange}
            />

            {errors.text && (
              <p className={styles.error}>{errors.text}</p>
            )}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "end",
              padding: "0 3px",
            }}
          >
            <Button
              text="Submit"
              type="submit"
              disabled={!isFormValid}
            />
          </div>
        </form>
      </div>

      <div className={styles.images}>
        <img
          src="images/Service 24_7-pana 1.svg"
          width={355}
          height={300}
          alt="Contact Illustration"
        />
      </div>
    </div>
  );
};

export default ContactForm;