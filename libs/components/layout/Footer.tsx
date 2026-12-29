import styles from "./Layout.module.css";

export default function Footer() {
  return <footer className={styles.footer}>© {new Date().getFullYear()} Nestar</footer>;
}
