import * as React from "react";

export interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div
      className="min-h-screen w-full grid grid-cols-12 gap-4"
      style={{ backgroundColor: "#f8edeb" }}
    >
      {children}
    </div>
  );
};