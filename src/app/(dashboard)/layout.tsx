import BottomNav from "@/components/Nav/BottomNav";
import "./globals.css";
import React from "react";
import SideNav from "@/components/Nav/Sidenav";
import Footer from "@/components/Footer";
import WithAuth from "./WithAuth";
import ClientI18nProvider from "@/components/ClientI18nProvider";
import { UserProvider } from "@/store/userContext";
import TawkChat from "@/components/TawkChat";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`text-white antialiased md:flex`}>
      <SideNav />
      <main className="flex-1 ml-0 md:ml-[220px]">
        <UserProvider>
          <WithAuth>
            <ClientI18nProvider>
              <TawkChat />
              {children}
            </ClientI18nProvider>
          </WithAuth>
        </UserProvider>
        <Footer />
      </main>
      <BottomNav />
    </div>
  );
}
