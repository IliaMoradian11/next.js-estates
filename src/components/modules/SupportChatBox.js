"use client";

import Link from "next/link";
import { MdClose } from "react-icons/md";
import { FaSignInAlt } from "react-icons/fa";

import styles from "./SupportChatBox.module.css";

function SupportChatBox({ handler, status }) {
  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <button onClick={() => handler(false)}>
          <MdClose />
        </button>
        <p>پشتیبانی</p>
      </div>
      {status === "unauthenticated" && (
        <div className={styles.notSignedIn}>
          <h5>ارتباط با ما</h5>
          <p>برای شروع، ایمیل خود را وارد کنید</p>
          <div>
            <input type="text" />
            <button>شروع</button>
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
      )}
    </div>
  );
}

export default SupportChatBox;
