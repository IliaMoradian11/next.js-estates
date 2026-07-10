import { BiSupport } from "react-icons/bi";

import styles from "./SupportButton.module.css";

function SupportButton({ handler }) {
  return (
    <button className={styles.button} onClick={() => handler((cur) => !cur)}>
      <BiSupport />
    </button>
  );
}

export default SupportButton;
