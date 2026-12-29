import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import NavLinks, { type NavItem } from "./NavLinks";
import styles from "./Layout.module.css";

const NAV_ITEMS: NavItem[] = [{ href: "/admin", label: "Dashboard" }];

// This layout is visual only. Access must be checked on the server
// (getServerSideProps or middleware) before any admin data is returned.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${styles.shell} ${styles.adminShell}`}>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <aside className={styles.sidebar}>
        <Link href="/admin" className={styles.brand}>
          Nestar Admin
        </Link>
        <NavLinks items={NAV_ITEMS} label="Admin" />
        <Link href="/" className={styles.navLink}>
          Back to site
        </Link>
      </aside>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
