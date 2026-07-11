"use client";

import { useState } from "react";
import { FiSend } from "react-icons/fi";
import toast from "react-hot-toast";

import styles from "./SendMessageSupport.module.css";

function SendMessageSupport({ messages }) {
  const [text, setText] = useState("");

  const submitHandler = async () => {
    try {
      const res = await fetch("/api/chat/support", {
        method: "POST",
        body: JSON.stringify({ text }),
        headers: { "Content-Type": "application/json" },
      });
      const json = await res.json();
      console.log(json);
    } catch (err) {
      toast.error("پیام ارسال نشد");
    }
  };

  return (
    <div className={styles.container}>
      <div>
        {messages.map((i) => (
          <div key={i._id}>{i.text}</div>
        ))}
      </div>
      <div>
        <button disabled={!text} onClick={submitHandler}>
          <FiSend />
        </button>
        <input
          type="text"
          placeholder="پیام خود را وارد کنید"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
    </div>
  );
}

export default SendMessageSupport;
