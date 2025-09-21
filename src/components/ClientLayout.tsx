"use client";

import { Layout } from "./Layout";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface ClientLayoutProps {
  children: React.ReactNode;
}

export const ClientLayout: React.FC<ClientLayoutProps> = ({ children }) => {
  return (
    <Layout>
      <Navbar />
      {children}
      <Footer />
    </Layout>
  );
};