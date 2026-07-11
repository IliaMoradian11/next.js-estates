"use client";

import { useRef } from "react";
import Link from "next/link";
import { FaSignInAlt } from "react-icons/fa";
import { v7 as uuidV7 } from "uuid";

import styles from "./SupportChatBoxStart.module.css";

function SupportChatBoxStart({ cookieChangeStateFn }) {
  const emailRef = useRef("");

  const startHandler = () => {
    const chatEmail = `${uuidV7()}-${emailRef.current.value}`;
    document.cookie = `chat-email=${chatEmail}`;
    cookieChangeStateFn(chatEmail);
  };

  return (
    <div className={styles.notSignedIn}>
      <h5>ارتباط با ما</h5>
      <p>برای شروع، ایمیل خود را وارد کنید</p>
      <div>
        <input type="text" ref={emailRef} />
        <button onClick={startHandler}>شروع</button>
      </div>
      <span>یا</span>
      <div>
        <p>وارد حساب کاربری خود شوید</p>
        <Link href="/account/sign-in">
          <FaSignInAlt />
          ورود
        </Link>
      </div>
    </div>
  );
}

export default SupportChatBoxStart;
