import React, { useEffect, useState } from "react";
import classes from "./Contact-Form.module.css";
import Notification from "../ui/notification";

async function sendContactData(contactDetails) {
  const response = await fetch("/api/contact", {
    method: "POST",
    body: JSON.stringify(contactDetails),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Something want wrong.");
  }
}

function ContactForm() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [requestStatus, setRequestStatus] = useState(null);
  const [requestError, setRequestError] = useState(null);

  useEffect(() => {
    if (requestStatus === "success" || requestStatus === "error") {
      const timer = setTimeout(() => {
        setRequestStatus(null);
        setRequestError(null);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [requestStatus]);

  async function formHandler(event) {
    event.preventDefault();

    setRequestStatus("pending");

    try {
      await sendContactData({
        email: userEmail,
        name: userName,
        message: userMessage,
      });
      setRequestStatus("success");
      setUserEmail("");
      setUserName("");
      setUserMessage("");
    } catch (error) {
      setRequestError(error.message);
      setRequestStatus("error");
    }
  }

  let notificationData;

  if (requestStatus === "pending") {
    notificationData = {
      title: "Sending message...",
      status: "pending",
      message: "Your message is on its way!",
    };
  }
  if (requestStatus === "success") {
    notificationData = {
      title: "Success",
      status: "success",
      message: "Your message is sended!",
    };
  }
  if (requestStatus === "error") {
    notificationData = {
      title: "Error",
      status: "error",
      message: requestError,
    };
  }

  return (
    <section onSubmit={formHandler} className={classes.contact}>
      <h1>How can I help you ?</h1>
      <form className={classes.form}>
        <div className={classes.controls}>
          <div className={classes.control}>
            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              required
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
            />
          </div>
          <div className={classes.control}>
            <label htmlFor="email">Your Name</label>
            <input
              type="text"
              id="name"
              required
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>
        </div>
        <div className={classes.control}>
          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            rows={5}
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
          />
        </div>
        <div className={classes.actions}>
          <button>Send Message</button>
        </div>
      </form>
      {notificationData && (
        <Notification
          title={notificationData.title}
          status={notificationData.status}
          message={notificationData.message}
        />
      )}
    </section>
  );
}

export default ContactForm;
