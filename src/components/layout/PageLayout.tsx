import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-paper text-ink">
    <Header />
    <main>{children}</main>
    <Footer />
  </div>
);

export default PageLayout;
