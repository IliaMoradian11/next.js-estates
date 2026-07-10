"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { TailSpin } from "react-loader-spinner";
import { FaUserAlt, FaSignInAlt } from "react-icons/fa";

import SupportButton from "./SupportButton";
import SupportChatBox from "../modules/SupportChatBox";

import styles from "./Layout.module.css";

function Layout({ children }) {
  const [showSupport, setShowSupport] = useState(false);
  const { status } = useSession();

  return (
    <>
      <header className={styles.header}>
        <div>
          <Link href="/">صفحه اصلی</Link>
          <Link href="/profiles">آگهی ها</Link>
        </div>
        {status === "loading" && (
          <button disabled>
            <TailSpin width={20} color="grey" strokeWidth={5} />
          </button>
        )}
        {status === "authenticated" && (
          <Link href="/dashboard">
            <FaUserAlt size="20px" />
          </Link>
        )}
        {status === "unauthenticated" && (
          <Link href="/account/sign-in">
            <FaSignInAlt />
            <span>ورود</span>
          </Link>
        )}
      </header>
      <div className={styles.content}>{children}</div>
      <footer className={styles.footer}>
        <section>
          <h4>سامانه خرید و اجاره ملک</h4>
        </section>
        <div>
          <section>
            <p>
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است. چاپگر ها و متون بلکه روزنامه و مجله
              در ستون و سطر آنچنان که لازم است.
            </p>
          </section>
          <section>
            <p>چرا ما؟</p>
            <ul>
              <li>تعرفه قانونی</li>
              <li>دسترسی سریع</li>
              <li>مشاورین خبره</li>
              <li>قولنامه محضری</li>
            </ul>
          </section>
        </div>
      </footer>
      <SupportButton handler={setShowSupport} />
      {showSupport && (
        <SupportChatBox handler={setShowSupport} status={status} />
      )}
    </>
  );
}

export default Layout;
