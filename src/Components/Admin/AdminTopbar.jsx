"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import styles from '@/app/admin/Admin.module.css';

export default function AdminTopbar({ setIsOpen }) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      router.push('/admin-login');
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className={styles.topbar}>
      <div className={styles.topbarLeft}>
        <button 
          className={styles.hamburgerBtn}
          onClick={() => setIsOpen(true)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
        <div className={styles.pageTitle}>Dashboard</div>
      </div>
      <div className={styles.topbarRight}>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </div>
  );
}
