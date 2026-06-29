"use client";
import React from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import EnrollModal from './EnrollModal';

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  
  // Check if we are on an admin route
  const isAdminRoute = pathname?.startsWith('/admin');

  if (isAdminRoute) {
    // Render only the children without the public navbar/footer
    return <>{children}</>;
  }

  // Render the public layout
  return (
    <>
      <Header />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      <EnrollModal />
    </>
  );
}
