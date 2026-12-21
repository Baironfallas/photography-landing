import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-ink text-paper">
    <Header />
    <main>{children}</main>
    <Footer />
  </div>
);

export default PageLayout;
