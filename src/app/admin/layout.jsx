"use client";
import React, { useState, useEffect } from 'react';
import AdminSidebar from '@/Components/Admin/AdminSidebar';
import AdminTopbar from '@/Components/Admin/AdminTopbar';
import styles from './Admin.module.css';

export default function AdminLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    // Initial check
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={styles.adminLayout}>
      <AdminSidebar isOpen={isOpen} setIsOpen={setIsOpen} isMobile={isMobile} />
      
      <div className={styles.mainContent}>
        <AdminTopbar setIsOpen={setIsOpen} />
        {children}
      </div>
    </div>
  );
}
