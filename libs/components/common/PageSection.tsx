import type { ReactNode } from "react";
import Head from "next/head";
import styles from "./PageSection.module.css";

type Props = { title: string; children?: ReactNode };

/** Sets the document title and renders the page heading with its content. */
export default function PageSection({ title, children }: Props) {
  const documentTitle = `${title} | Nestar`;

  return (
    <main className={styles.section}>
      <Head>
        <title>{documentTitle}</title>
      </Head>
      <h1 className={styles.title}>{title}</h1>
      {children}
    </main>
  );
}
