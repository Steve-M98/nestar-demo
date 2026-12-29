import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";
import styles from "./Layout.module.css";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <Header />
      <div className={styles.content}>{children}</div>
      <Footer />
    </div>
  );
}
