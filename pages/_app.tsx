import type { AppProps } from "next/app";
import Head from "next/head";
import type { NextPageWithLayout } from "@/libs/types/page";
import "../styles/globals.css";

type Props = AppProps & { Component: NextPageWithLayout };

export default function App({ Component, pageProps }: Props) {
  const getLayout = Component.getLayout ?? ((page) => page);

  return (
    <>
      <Head>
        <title>Nestar</title>
      </Head>
      {getLayout(<Component {...pageProps} />)}
    </>
  );
}
