import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./Layout.module.css";

export type NavItem = { href: string; label: string };

export default function NavLinks({ items, label }: { items: NavItem[]; label: string }) {
  const { pathname } = useRouter();

  return (
    <nav className={styles.nav} aria-label={label}>
      {items.map(({ href, label }) => {
        const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            className={styles.navLink}
            aria-current={active ? "page" : undefined}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
