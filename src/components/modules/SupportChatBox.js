"use client";

import { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";

import SupportChatBoxStart from "./SupportChatBoxStart";
import SendMessageSupport from "./SendMessageSupport";
import { getDataFromCookie } from "@/utils/cookie";

import styles from "./SupportChatBox.module.css";

function SupportChatBox({ handler, status }) {
  const [cookieChatEmail, setCookieChatEmail] = useState(
    getDataFromCookie("chat-email"),
  );
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetch("/api/chat/support")
      .then((res) => res.json())
      .then((json) => setMessages(json.data || []));
  }, [cookieChatEmail]);

  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <button onClick={() => handler(false)}>
          <MdClose />
        </button>
        <p>پشتیبانی</p>
      </div>
      <div className={styles.content}>
        {status === "unauthenticated" && !cookieChatEmail && (
          <SupportChatBoxStart cookieChangeStateFn={setCookieChatEmail} />
        )}
        {status !== "loading" &&
          (status === "authenticated" || cookieChatEmail) && (
            <SendMessageSupport messages={messages} />
          )}
      </div>
    </div>
  );
}

export default SupportChatBox;
