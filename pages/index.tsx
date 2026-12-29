import Image from "next/image";
import MainLayout from "@/libs/components/layout/MainLayout";
import type { NextPageWithLayout } from "@/libs/types/page";

const Home: NextPageWithLayout = () => {
  return (
    <div className="home">
      <main className="home-main">
        <h1> PAGES ROUTER via NEXT JS </h1>
        <div className="intro">
          <h1 className="intro-title">
            To get started, edit the{" "}
            <code className="inline-code">pages/index.tsx</code> file.
          </h1>
          <p className="intro-copy">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="text-link"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="text-link"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="actions">
          <a
            className="action action-primary"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="action-logo"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Deploy Now
          </a>
          <a
            className="action action-secondary"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
};

Home.getLayout = (page) => <MainLayout>{page}</MainLayout>;

export default Home;
