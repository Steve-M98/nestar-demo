import type { ReactElement, ReactNode } from "react";
import type { NextPage } from "next";

/** A page that can choose its own layout through `getLayout`. */
export type NextPageWithLayout<P = {}> = NextPage<P> & {
  getLayout?: (page: ReactElement) => ReactNode;
};
