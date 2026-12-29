import Link from "next/link";
import NavLinks, { type NavItem } from "./NavLinks";
import styles from "./Layout.module.css";

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/property", label: "Properties" },
  { href: "/agent", label: "Agents" },
  { href: "/mypage", label: "My page" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        Nestar
      </Link>
      <NavLinks items={NAV_ITEMS} label="Main" />
      <Link href="/account/join" className={styles.join}>
        Join
      </Link>
    </header>
  );
}
